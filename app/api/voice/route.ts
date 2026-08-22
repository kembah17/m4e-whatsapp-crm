import { NextRequest, NextResponse } from 'next/server'
import { readFileSync } from 'fs'
import { join } from 'path'

// ---------------------------------------------------------------------------
// Rate limiter – simple in-memory sliding window (10 req/min per IP)
// ---------------------------------------------------------------------------
const RATE_LIMIT_WINDOW = 60_000 // 1 minute in ms
const RATE_LIMIT_MAX = 10

const requestLog = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = requestLog.get(ip) ?? []
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW)
  if (recent.length >= RATE_LIMIT_MAX) return true
  recent.push(now)
  requestLog.set(ip, recent)
  return false
}

// Periodic cleanup to prevent memory leak
setInterval(() => {
  const now = Date.now()
  requestLog.forEach((timestamps, ip) => {
    const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW)
    if (recent.length === 0) requestLog.delete(ip)
    else requestLog.set(ip, recent)
  })
}, 60_000)

// ---------------------------------------------------------------------------
// Load knowledge base (first 2000 chars) for system prompt context
// ---------------------------------------------------------------------------
let knowledgeBase = ''
try {
  const kbPath = join(process.cwd(), 'voice-agent', 'knowledge-base.md')
  const full = readFileSync(kbPath, 'utf-8')
  knowledgeBase = full.slice(0, 2000)
} catch {
  knowledgeBase = 'You are a helpful marketing assistant for Marketing4Effect, an AI-powered customer growth company based in Abuja, Nigeria.'
}

const SYSTEM_PROMPT = `You are the Marketing4Effect AI assistant on their website. Be helpful, concise, and friendly. Answer questions about the company, services, and pricing. Keep responses under 150 words for voice readability. Do not use markdown formatting in responses.

Context about the company:
${knowledgeBase}`

// ---------------------------------------------------------------------------
// POST handler
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  // Rate limiting
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    request.headers.get('x-real-ip') ??
    'unknown'

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a moment and try again.' },
      { status: 429 }
    )
  }

  // Validate API key
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey || apiKey === 'placeholder_replace_with_real_key') {
    return NextResponse.json(
      { error: 'Voice assistant is not configured yet.' },
      { status: 503 }
    )
  }

  // Parse request body
  let message: string
  let history: Array<{ role: string; content: string }>
  try {
    const body = await request.json()
    message = body.message
    history = body.history ?? []
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required.' },
        { status: 400 }
      )
    }
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    )
  }

  // Build messages array for OpenRouter
  const messages = [
    { role: 'system' as const, content: SYSTEM_PROMPT },
    ...history.slice(-8).map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    })),
    { role: 'user' as const, content: message },
  ]

  try {
    const response = await fetch(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL ?? 'https://marketing4effect.com',
          'X-Title': 'Marketing4Effect Voice Assistant',
        },
        body: JSON.stringify({
          model: 'nvidia/nemotron-3-nano-30b-a3b:free',
          messages,
          max_tokens: 300,
          temperature: 0.7,
        }),
      }
    )

    if (!response.ok) {
      const errorText = await response.text()
      console.error('OpenRouter error:', response.status, errorText)
      return NextResponse.json(
        { error: 'Failed to get a response. Please try again.' },
        { status: 502 }
      )
    }

    const data = await response.json()
    const reply =
      data.choices?.[0]?.message?.content?.trim() ??
      'Sorry, I could not generate a response.'

    return NextResponse.json({ reply })
  } catch (err) {
    console.error('Voice API error:', err)
    return NextResponse.json(
      { error: 'An unexpected error occurred.' },
      { status: 500 }
    )
  }
}
