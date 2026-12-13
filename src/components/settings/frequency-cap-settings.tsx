'use client'

import { useCallback, useEffect, useState } from 'react'
import { Loader2, RotateCcw, Save, ShieldAlert } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChannelCap {
  channel: string
  current: number
  default: number
  max: number
  isCustom: boolean
}

interface FrequencyCapData {
  channels: ChannelCap[]
  canEdit: boolean
}

const CHANNEL_LABELS: Record<string, { label: string; emoji: string; description: string }> = {
  whatsapp: {
    label: 'WhatsApp',
    emoji: '💬',
    description: 'Messages per contact per rolling 7-day window',
  },
  email: {
    label: 'Email',
    emoji: '📧',
    description: 'Emails per contact per rolling 7-day window',
  },
  sms: {
    label: 'SMS',
    emoji: '📱',
    description: 'Text messages per contact per rolling 7-day window',
  },
}

export function FrequencyCapSettings() {
  const [data, setData] = useState<FrequencyCapData | null>(null)
  const [drafts, setDrafts] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const fetchCaps = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/settings/frequency-caps')
      if (!res.ok) throw new Error('Failed to load frequency caps')
      const json = await res.json() as FrequencyCapData
      setData(json)
      // Initialise drafts from current values
      const d: Record<string, number> = {}
      for (const ch of json.channels) {
        d[ch.channel] = ch.current
      }
      setDrafts(d)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCaps()
  }, [fetchCaps])

  const hasChanges = data
    ? data.channels.some((ch) => drafts[ch.channel] !== ch.current)
    : false

  const handleSave = async () => {
    try {
      setSaving(true)
      setError(null)
      setSuccess(false)
      const res = await fetch('/api/settings/frequency-caps', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ caps: drafts }),
      })
      if (!res.ok) {
        const json = await res.json()
        throw new Error(json.error || 'Failed to save')
      }
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
      await fetchCaps()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleReset = (channel: string, defaultVal: number) => {
    setDrafts((prev) => ({ ...prev, [channel]: defaultVal }))
  }

  const handleResetAll = () => {
    if (!data) return
    const d: Record<string, number> = {}
    for (const ch of data.channels) {
      d[ch.channel] = ch.default
    }
    setDrafts(d)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
        <span className="ml-2 text-sm text-muted-foreground">Loading frequency caps…</span>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
        {error || 'Failed to load frequency cap settings'}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-foreground">Broadcast Frequency Caps</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Control how many messages each contact can receive per channel in a rolling 7-day window.
          This prevents over-messaging and protects your sender reputation.
        </p>
      </div>

      {/* Info banner */}
      <div className="flex gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-primary" />
        <div className="text-sm text-muted-foreground">
          <p className="font-medium text-foreground">How it works</p>
          <p className="mt-1">
            Each contact has a per-channel message counter that rolls over a 7-day window.
            When the cap is reached, broadcasts and automations skip that contact on that
            channel until older messages fall outside the window. Manual replies are never blocked.
          </p>
        </div>
      </div>

      {/* Channel cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.channels.map((ch) => {
          const meta = CHANNEL_LABELS[ch.channel] || {
            label: ch.channel,
            emoji: '📨',
            description: 'Messages per contact per week',
          }
          const draft = drafts[ch.channel] ?? ch.current
          const isModified = draft !== ch.current
          const isCustom = ch.isCustom || draft !== ch.default

          return (
            <div
              key={ch.channel}
              className={cn(
                'rounded-xl border p-5 transition-colors',
                isModified
                  ? 'border-primary/40 bg-primary/5'
                  : 'border-border bg-card',
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{meta.emoji}</span>
                  <span className="font-semibold text-foreground">{meta.label}</span>
                </div>
                {isCustom && (
                  <button
                    type="button"
                    onClick={() => handleReset(ch.channel, ch.default)}
                    className="flex items-center gap-1 rounded px-2 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    title={`Reset to default (${ch.default})`}
                  >
                    <RotateCcw className="size-3" />
                    Default
                  </button>
                )}
              </div>

              <p className="mt-2 text-xs text-muted-foreground">{meta.description}</p>

              {/* Slider + number input */}
              <div className="mt-4 space-y-3">
                <input
                  type="range"
                  min={1}
                  max={ch.max}
                  value={draft}
                  onChange={(e) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [ch.channel]: Number(e.target.value),
                    }))
                  }
                  disabled={!data.canEdit}
                  className="w-full accent-primary"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <input
                      type="number"
                      min={1}
                      max={ch.max}
                      value={draft}
                      onChange={(e) => {
                        const v = Number(e.target.value)
                        if (v >= 1 && v <= ch.max) {
                          setDrafts((prev) => ({ ...prev, [ch.channel]: v }))
                        }
                      }}
                      disabled={!data.canEdit}
                      className="w-16 rounded-md border border-input bg-background px-2 py-1 text-center text-sm font-medium text-foreground"
                    />
                    <span className="text-xs text-muted-foreground">/ week</span>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    <span>Default: {ch.default}</span>
                    <span className="mx-1">·</span>
                    <span>Max: {ch.max}</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Actions */}
      {data.canEdit && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !hasChanges}
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              hasChanges
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'bg-muted text-muted-foreground cursor-not-allowed',
            )}
          >
            {saving ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Save className="size-4" />
            )}
            {saving ? 'Saving…' : 'Save changes'}
          </button>

          <button
            type="button"
            onClick={handleResetAll}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg border border-input px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <RotateCcw className="size-4" />
            Reset all to defaults
          </button>

          {success && (
            <span className="text-sm font-medium text-emerald-600">✓ Saved successfully</span>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {!data.canEdit && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-sm text-amber-700 dark:text-amber-400">
          Only account admins and owners can change frequency caps.
        </div>
      )}
    </div>
  )
}
