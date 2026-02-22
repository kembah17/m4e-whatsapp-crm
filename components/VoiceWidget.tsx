'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { content } from '@/app/content'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

type Status = 'ready' | 'listening' | 'thinking' | 'speaking'

// ---------------------------------------------------------------------------
// SpeechRecognition type shim
// ---------------------------------------------------------------------------
interface SpeechRecognitionEvent {
  results: { [index: number]: { [index: number]: { transcript: string } } }
  resultIndex: number
}

interface SpeechRecognitionInstance {
  lang: string
  interimResults: boolean
  continuous: boolean
  onresult: ((e: SpeechRecognitionEvent) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

function getSpeechRecognition(): SpeechRecognitionInstance | null {
  if (typeof window === 'undefined') return null
  const SR =
    (window as unknown as Record<string, unknown>).SpeechRecognition ||
    (window as unknown as Record<string, unknown>).webkitSpeechRecognition
  if (!SR) return null
  return new (SR as new () => SpeechRecognitionInstance)()
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function VoiceWidget() {
  const v = content.voice

  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [status, setStatus] = useState<Status>('ready')
  const [speechSupported, setSpeechSupported] = useState(true)

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Check speech support on mount
  useEffect(() => {
    const sr = getSpeechRecognition()
    if (!sr) setSpeechSupported(false)
  }, [])

  // Auto-scroll chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, status])

  // Greet on first open
  const hasGreeted = useRef(false)
  useEffect(() => {
    if (isOpen && !hasGreeted.current) {
      hasGreeted.current = true
      setMessages([{ role: 'assistant', content: v.greeting }])
    }
  }, [isOpen, v.greeting])

  // -------------------------------------------------------------------
  // Send message to API
  // -------------------------------------------------------------------
  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim()) return

      const userMsg: ChatMessage = { role: 'user', content: text.trim() }
      setMessages((prev) => {
        const next = [...prev, userMsg]
        return next.slice(-10)
      })
      setInput('')
      setStatus('thinking')

      try {
        const res = await fetch('/api/voice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: text.trim(),
            history: messages.slice(-8),
          }),
        })

        if (!res.ok) {
          throw new Error('API error')
        }

        const data = await res.json()
        const reply = data.reply || v.error

        const assistantMsg: ChatMessage = { role: 'assistant', content: reply }
        setMessages((prev) => {
          const next = [...prev, assistantMsg]
          return next.slice(-10)
        })

        // Speak the reply
        if (speechSupported && window.speechSynthesis) {
          setStatus('speaking')
          const utterance = new SpeechSynthesisUtterance(reply)
          utterance.lang = 'en-NG'
          // Fallback: if en-NG voice not available, browser uses default en
          utterance.rate = 0.95
          utterance.onend = () => setStatus('ready')
          utterance.onerror = () => setStatus('ready')
          window.speechSynthesis.cancel()
          window.speechSynthesis.speak(utterance)
        } else {
          setStatus('ready')
        }
      } catch {
        setMessages((prev) => [
          ...prev.slice(-9),
          { role: 'assistant', content: v.error },
        ])
        setStatus('ready')
      }
    },
    [messages, speechSupported, v.error]
  )

  // -------------------------------------------------------------------
  // Voice recognition
  // -------------------------------------------------------------------
  const startListening = useCallback(() => {
    if (!speechSupported) return
    window.speechSynthesis?.cancel()

    const recognition = getSpeechRecognition()
    if (!recognition) return

    recognition.lang = 'en-NG'
    recognition.interimResults = false
    recognition.continuous = false

    recognition.onresult = (e: SpeechRecognitionEvent) => {
      const transcript = e.results[e.resultIndex][0].transcript
      if (transcript) sendMessage(transcript)
    }

    recognition.onerror = () => {
      setStatus('ready')
    }

    recognition.onend = () => {
      if (status === 'listening') setStatus('ready')
    }

    recognitionRef.current = recognition
    setStatus('listening')
    recognition.start()
  }, [speechSupported, sendMessage, status])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    setStatus('ready')
  }, [])

  const toggleListening = useCallback(() => {
    if (status === 'listening') {
      stopListening()
    } else if (status === 'ready') {
      startListening()
    }
  }, [status, startListening, stopListening])

  // -------------------------------------------------------------------
  // Text submit
  // -------------------------------------------------------------------
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && status !== 'thinking') {
      sendMessage(input)
    }
  }

  // -------------------------------------------------------------------
  // Status label
  // -------------------------------------------------------------------
  const statusLabel = (() => {
    switch (status) {
      case 'listening':
        return v.listening
      case 'thinking':
        return v.thinking
      case 'speaking':
        return v.speaking
      default:
        return speechSupported ? v.ready : v.unsupported
    }
  })()

  // -------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999 }}>
      {/* Chat Panel */}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            bottom: 72,
            right: 0,
            width: 300,
            maxHeight: 460,
            background: '#0F0F1A',
            borderRadius: 16,
            border: '1px solid rgba(79,70,229,0.3)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            fontFamily: 'var(--font-body, "Source Sans 3", sans-serif)',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '14px 16px',
              background: 'linear-gradient(135deg, #4F46E5, #9E46E5)',
              color: '#fff',
              fontSize: 14,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>{v.panelTitle}</span>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              style={{
                background: 'none',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                fontSize: 18,
                lineHeight: 1,
                padding: 0,
              }}
            >
              \u2715
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              minHeight: 200,
              maxHeight: 300,
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  background:
                    msg.role === 'user'
                      ? '#4F46E5'
                      : 'rgba(255,255,255,0.08)',
                  color: '#fff',
                  padding: '8px 12px',
                  borderRadius: 12,
                  maxWidth: '85%',
                  fontSize: 13,
                  lineHeight: 1.5,
                  wordBreak: 'break-word',
                }}
              >
                {msg.content}
              </div>
            ))}

            {/* Typing indicator */}
            {status === 'thinking' && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  background: 'rgba(255,255,255,0.08)',
                  padding: '8px 16px',
                  borderRadius: 12,
                  display: 'flex',
                  gap: 4,
                }}
              >
                <span className="voice-dot" style={{ animationDelay: '0ms' }} />
                <span
                  className="voice-dot"
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className="voice-dot"
                  style={{ animationDelay: '300ms' }}
                />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Status bar */}
          <div
            style={{
              padding: '6px 12px',
              fontSize: 11,
              color: 'rgba(255,255,255,0.5)',
              textAlign: 'center',
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {statusLabel}
          </div>

          {/* Input area */}
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              padding: 8,
              gap: 6,
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={v.placeholder}
              disabled={status === 'thinking'}
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                padding: '8px 10px',
                color: '#fff',
                fontSize: 13,
                outline: 'none',
              }}
            />
            {/* Mic button inside panel */}
            {speechSupported && (
              <button
                type="button"
                onClick={toggleListening}
                aria-label={status === 'listening' ? 'Stop listening' : 'Start listening'}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: 'none',
                  background: status === 'listening' ? '#D4940A' : '#4F46E5',
                  color: '#fff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'background 0.2s',
                }}
              >
                <MicIcon size={16} />
              </button>
            )}
            {/* Send button */}
            <button
              type="submit"
              disabled={!input.trim() || status === 'thinking'}
              aria-label="Send message"
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: 'none',
                background:
                  input.trim() && status !== 'thinking'
                    ? '#4F46E5'
                    : 'rgba(255,255,255,0.1)',
                color: '#fff',
                cursor:
                  input.trim() && status !== 'thinking'
                    ? 'pointer'
                    : 'default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'background 0.2s',
              }}
            >
              <SendIcon size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? 'Close assistant' : 'Open assistant'}
        style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          border: 'none',
          background: '#4F46E5',
          color: '#fff',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(79,70,229,0.4)',
          position: 'relative',
          transition: 'transform 0.2s',
        }}
      >
        {/* Pulse ring when listening */}
        {status === 'listening' && (
          <span
            style={{
              position: 'absolute',
              inset: -6,
              borderRadius: '50%',
              border: '2px solid #D4940A',
              animation: 'voicePulse 1.5s ease-in-out infinite',
            }}
          />
        )}
        {isOpen ? <CloseIcon size={24} /> : <MicIcon size={24} />}
      </button>

      {/* Inline styles for animations */}
      <style>{`
        @keyframes voicePulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes voiceDotBounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
        .voice-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(255,255,255,0.5);
          display: inline-block;
          animation: voiceDotBounce 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Inline SVG Icons (no external deps)
// ---------------------------------------------------------------------------
function MicIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="1" width="6" height="12" rx="3" />
      <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  )
}

function CloseIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function SendIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  )
}
