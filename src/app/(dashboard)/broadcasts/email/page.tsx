"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/use-auth'
import type { EmailTemplate } from '@/types/email-templates'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { TemplatePicker } from '@/components/email/template-picker'
import { Loader2, Send, ArrowLeft, Mail, Users, FileText, Eye } from 'lucide-react'
import { toast } from 'sonner'
import dynamic from 'next/dynamic'

const EmailEditor = dynamic(() => import('@/components/email/email-editor').then(m => ({ default: m.EmailEditor })), {
  ssr: false,
  loading: () => <div className="h-64 animate-pulse rounded-lg bg-muted" />,
})

type Step = 'template' | 'audience' | 'compose' | 'review'

interface Segment {
  id: string
  name: string
  contact_count?: number
}

export default function EmailBroadcastPage() {
  const router = useRouter()
  const { accountId } = useAuth()
  const [step, setStep] = useState<Step>('template')
  const [sending, setSending] = useState(false)

  // Form state
  const [broadcastName, setBroadcastName] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null)
  const [subject, setSubject] = useState('')
  const [htmlBody, setHtmlBody] = useState('')
  const [textBody, setTextBody] = useState('')
  const [audienceType, setAudienceType] = useState<'all' | 'segment'>('all')
  const [segmentId, setSegmentId] = useState('')
  const [segments, setSegments] = useState<Segment[]>([])
  const [contactCount, setContactCount] = useState<number | null>(null)

  // Load segments
  useEffect(() => {
    if (!accountId) return
    fetch(`/api/segments?account_id=${accountId}`)
      .then(r => r.json())
      .then(d => setSegments(d.segments ?? d.data ?? []))
      .catch(() => {})
  }, [accountId])

  // Estimate contact count
  useEffect(() => {
    if (!accountId) return
    const params = new URLSearchParams({ account_id: accountId, has_email: 'true' })
    if (audienceType === 'segment' && segmentId) params.set('segment_id', segmentId)
    fetch(`/api/contacts/count?${params}`)
      .then(r => r.json())
      .then(d => setContactCount(d.count ?? null))
      .catch(() => setContactCount(null))
  }, [accountId, audienceType, segmentId])

  const handleTemplateSelect = (template: EmailTemplate) => {
    setSelectedTemplate(template)
    setSubject(template.subject)
    setHtmlBody(template.html_body)
    setTextBody(template.text_body || '')
    if (!broadcastName) setBroadcastName(`${template.name} Broadcast`)
    setStep('audience')
  }

  const handleSkipTemplate = () => {
    setStep('audience')
  }

  const handleSend = async () => {
    if (!accountId || !subject || !htmlBody || !broadcastName) {
      toast.error('Please fill in all required fields')
      return
    }
    setSending(true)
    try {
      const res = await fetch('/api/email/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          account_id: accountId,
          name: broadcastName,
          template_id: selectedTemplate?.id,
          subject,
          html_body: htmlBody,
          text_body: textBody,
          segment_id: audienceType === 'segment' ? segmentId : undefined,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to send')
      toast.success(data.message || 'Broadcast sent successfully!')
      router.push('/broadcasts')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to send broadcast')
    } finally {
      setSending(false)
    }
  }

  const steps: { key: Step; label: string; icon: typeof Mail }[] = [
    { key: 'template', label: 'Template', icon: FileText },
    { key: 'audience', label: 'Audience', icon: Users },
    { key: 'compose', label: 'Compose', icon: Mail },
    { key: 'review', label: 'Review & Send', icon: Send },
  ]

  const currentIdx = steps.findIndex(s => s.key === step)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => router.push('/broadcasts')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Mail className="h-6 w-6" /> New Email Broadcast
          </h1>
          <p className="text-sm text-muted-foreground">Send emails to your contacts</p>
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s.key} className="flex items-center gap-2">
            <button
              onClick={() => i <= currentIdx ? setStep(s.key) : undefined}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                s.key === step
                  ? 'bg-primary text-primary-foreground'
                  : i < currentIdx
                  ? 'bg-primary/20 text-primary cursor-pointer'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              <s.icon className="h-3.5 w-3.5" />
              {s.label}
            </button>
            {i < steps.length - 1 && (
              <div className={`h-px w-8 ${i < currentIdx ? 'bg-primary' : 'bg-muted'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Choose Template */}
      {step === 'template' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Choose a Template (Optional)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Broadcast Name *</Label>
              <Input
                value={broadcastName}
                onChange={e => setBroadcastName(e.target.value)}
                placeholder="e.g. December Newsletter"
                className="mt-1"
              />
            </div>
            <div className="flex gap-3">
              <TemplatePicker
                onSelect={handleTemplateSelect}
                trigger={
                  <Button className="gap-2">
                    <FileText className="h-4 w-4" /> Browse Templates
                  </Button>
                }
              />
              <Button variant="outline" onClick={handleSkipTemplate}>
                Start from Scratch
              </Button>
            </div>
            {selectedTemplate && (
              <div className="rounded-lg border bg-accent/30 p-3">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">{selectedTemplate.name}</span>
                  <Badge variant="secondary" className="text-[10px]">{selectedTemplate.category}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Subject: {selectedTemplate.subject}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 2: Select Audience */}
      {step === 'audience' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Select Audience</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Send to</Label>
              <Select value={audienceType} onValueChange={(v) => setAudienceType(v as 'all' | 'segment')}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All contacts with email</SelectItem>
                  <SelectItem value="segment">Specific segment</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {audienceType === 'segment' && (
              <div>
                <Label>Segment</Label>
                <Select value={segmentId} onValueChange={setSegmentId}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Choose a segment" />
                  </SelectTrigger>
                  <SelectContent>
                    {segments.map(s => (
                      <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {contactCount !== null && (
              <div className="flex items-center gap-2 rounded-lg bg-accent/30 p-3">
                <Users className="h-4 w-4 text-primary" />
                <span className="text-sm">
                  <strong>{contactCount}</strong> contacts with email addresses
                </span>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <Button variant="outline" onClick={() => setStep('template')}>Back</Button>
              <Button onClick={() => setStep('compose')}>Next: Compose</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Compose */}
      {step === 'compose' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Compose Email</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Subject Line *</Label>
              <Input
                value={subject}
                onChange={e => setSubject(e.target.value)}
                placeholder="e.g. Special offer just for you, {{name}}"
                className="mt-1"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <Label>Email Body *</Label>
                <TemplatePicker
                  onSelect={(t) => {
                    setHtmlBody(t.html_body)
                    if (t.subject && !subject) setSubject(t.subject)
                    setSelectedTemplate(t)
                  }}
                  trigger={
                    <Button variant="ghost" size="sm" className="gap-1 text-xs">
                      <FileText className="h-3 w-3" /> Insert Template
                    </Button>
                  }
                />
              </div>
              <EmailEditor
                content={htmlBody}
                onChange={setHtmlBody}
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button variant="outline" onClick={() => setStep('audience')}>Back</Button>
              <Button onClick={() => setStep('review')} disabled={!subject || !htmlBody}>
                Next: Review
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Review & Send */}
      {step === 'review' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Review & Send</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border p-3">
                <p className="text-xs text-muted-foreground">Broadcast Name</p>
                <p className="font-medium text-sm">{broadcastName || 'Untitled'}</p>
              </div>
              <div className="rounded-lg border p-3">
                <p className="text-xs text-muted-foreground">Recipients</p>
                <p className="font-medium text-sm">
                  {contactCount ?? '...'} contacts
                  {audienceType === 'segment' && segmentId && (
                    <Badge variant="secondary" className="ml-2 text-[10px]">Segment</Badge>
                  )}
                </p>
              </div>
              <div className="rounded-lg border p-3 sm:col-span-2">
                <p className="text-xs text-muted-foreground">Subject</p>
                <p className="font-medium text-sm">{subject}</p>
              </div>
              {selectedTemplate && (
                <div className="rounded-lg border p-3 sm:col-span-2">
                  <p className="text-xs text-muted-foreground">Template</p>
                  <p className="font-medium text-sm">{selectedTemplate.name}</p>
                </div>
              )}
            </div>

            {/* Preview */}
            <div className="rounded-lg border">
              <div className="flex items-center gap-2 border-b px-3 py-2">
                <Eye className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs font-medium">Email Preview</span>
              </div>
              <div className="p-4">
                <div
                  className="mx-auto max-w-[600px] rounded border bg-white p-4 text-sm"
                  dangerouslySetInnerHTML={{ __html: htmlBody }}
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button variant="outline" onClick={() => setStep('compose')}>Back</Button>
              <Button
                onClick={handleSend}
                disabled={sending || !broadcastName || !subject || !htmlBody}
                className="gap-2"
              >
                {sending ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
                ) : (
                  <><Send className="h-4 w-4" /> Send Broadcast</>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
