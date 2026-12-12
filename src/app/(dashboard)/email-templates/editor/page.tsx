"use client"

import { useEffect, useState, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { EmailEditor } from '@/components/email/email-editor'
import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  ArrowLeft,
  Code,
  Eye,
  Loader2,
  Plus,
  Save,
  Sparkles,
  X,
} from 'lucide-react'
import type {
  EmailTemplateCategory,
  EmailTemplateUpdate,
} from '@/types/email-templates'
import { EMAIL_TEMPLATE_CATEGORIES } from '@/types/email-templates'
import {
  getTemplate,
  createTemplate,
  updateTemplate,
} from '@/lib/email/template-service'

export default function TemplateEditorPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const templateId = searchParams.get('id')
  const isEditing = !!templateId
  const { profile } = useAuth()

  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<'visual' | 'html' | 'preview'>(
    'visual',
  )

  // Form state
  const [name, setName] = useState('')
  const [category, setCategory] = useState<EmailTemplateCategory>('general')
  const [subject, setSubject] = useState('')
  const [htmlBody, setHtmlBody] = useState('')
  const [textBody, setTextBody] = useState('')
  const [variables, setVariables] = useState<string[]>([
    'name',
    'business_name',
  ])
  const [newVariable, setNewVariable] = useState('')
  const [isPreset, setIsPreset] = useState(false)

  // Load existing template for editing
  useEffect(() => {
    if (!templateId) return
    setLoading(true)
    getTemplate(templateId)
      .then((t) => {
        if (t) {
          setName(t.name)
          setCategory(t.category)
          setSubject(t.subject)
          setHtmlBody(t.html_body)
          setTextBody(t.text_body || '')
          setVariables((t.variables as string[]) || [])
          setIsPreset(t.is_preset)
        }
      })
      .catch(() => {
        toast.error('Failed to load template')
      })
      .finally(() => setLoading(false))
  }, [templateId])

  // Auto-detect variables from HTML body
  const detectVariables = useCallback((html: string) => {
    const matches = html.match(/\{\{([a-zA-Z_]+)\}\}/g)
    if (matches) {
      const detected = [
        ...new Set(matches.map((m) => m.replace(/[{}]/g, ''))),
      ]
      setVariables((prev) => [...new Set([...prev, ...detected])])
    }
  }, [])

  const handleHtmlChange = useCallback(
    (html: string) => {
      setHtmlBody(html)
      detectVariables(html)
    },
    [detectVariables],
  )

  const addVariable = () => {
    const v = newVariable.trim().toLowerCase().replace(/\s+/g, '_')
    if (v && !variables.includes(v)) {
      setVariables([...variables, v])
      setNewVariable('')
    }
  }

  const removeVariable = (v: string) => {
    setVariables(variables.filter((x) => x !== v))
  }

  // Generate plain text from HTML
  const generatePlainText = () => {
    const text = htmlBody
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n\n')
      .replace(/<\/h[1-6]>/gi, '\n\n')
      .replace(/<li>/gi, '- ')
      .replace(/<\/li>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&bull;/g, '\u2022')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
    setTextBody(text)
    toast.success('Plain text generated from HTML')
  }

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error('Template name is required')
      return
    }
    if (!subject.trim()) {
      toast.error('Subject line is required')
      return
    }
    if (!htmlBody.trim()) {
      toast.error('Email body is required')
      return
    }

    setSaving(true)
    try {
      if (isEditing && templateId) {
        const updates: EmailTemplateUpdate = {
          name: name.trim(),
          category,
          subject: subject.trim(),
          html_body: htmlBody,
          text_body: textBody || undefined,
          variables,
        }
        await updateTemplate(templateId, updates)
        toast.success('Template updated successfully')
      } else {
        await createTemplate({
          account_id: profile?.account_id || null,
          name: name.trim(),
          category,
          subject: subject.trim(),
          html_body: htmlBody,
          text_body: textBody || null,
          variables,
          is_preset: false,
          is_active: true,
        })
        toast.success('Template created successfully')
      }
      router.push('/email-templates')
    } catch (err) {
      toast.error(
        `Failed to ${isEditing ? 'update' : 'create'} template`,
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/email-templates')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {isEditing ? 'Edit Template' : 'Create Template'}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isEditing
                ? 'Modify your email template'
                : 'Design a new reusable email template'}
            </p>
          </div>
          {isPreset && (
            <Badge
              variant="outline"
              className="border-primary/30 text-primary"
            >
              <Sparkles className="mr-1 h-3 w-3" /> Preset
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => router.push('/email-templates')}
          >
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            {isEditing ? 'Update' : 'Create'} Template
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left: Metadata */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Template Details</CardTitle>
            <CardDescription>Name, category, and settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Template Name</Label>
              <Input
                placeholder="e.g. Welcome: New Customer"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Select
                value={category}
                onValueChange={(v) =>
                  setCategory(v as EmailTemplateCategory)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {EMAIL_TEMPLATE_CATEGORIES.map((c) => (
                    <SelectItem key={c.value} value={c.value}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Subject Line</Label>
              <Input
                placeholder="e.g. Welcome to {{business_name}}!"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Use {'{{variable}}'} for personalization
              </p>
            </div>

            {/* Variables */}
            <div className="space-y-2">
              <Label>Variables</Label>
              <div className="flex flex-wrap gap-1.5">
                {variables.map((v) => (
                  <Badge
                    key={v}
                    variant="secondary"
                    className="gap-1 font-mono text-xs"
                  >
                    {'{{'}
                    {v}
                    {'}}'}
                    <button
                      onClick={() => removeVariable(v)}
                      className="ml-0.5 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="variable_name"
                  value={newVariable}
                  onChange={(e) => setNewVariable(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addVariable()}
                  className="h-8 text-sm"
                />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={addVariable}
                  className="h-8"
                >
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            {/* Plain text */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Plain Text Version</Label>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={generatePlainText}
                  className="h-7 text-xs"
                >
                  Auto-generate
                </Button>
              </div>
              <Textarea
                placeholder="Plain text fallback..."
                value={textBody}
                onChange={(e) => setTextBody(e.target.value)}
                rows={6}
                className="font-mono text-xs"
              />
            </div>
          </CardContent>
        </Card>

        {/* Right: Editor */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Email Body</CardTitle>
              <Tabs
                value={activeTab}
                onValueChange={(v) =>
                  setActiveTab(v as typeof activeTab)
                }
              >
                <TabsList className="h-8">
                  <TabsTrigger
                    value="visual"
                    className="h-7 gap-1 text-xs"
                  >
                    <Eye className="h-3.5 w-3.5" /> Visual
                  </TabsTrigger>
                  <TabsTrigger
                    value="html"
                    className="h-7 gap-1 text-xs"
                  >
                    <Code className="h-3.5 w-3.5" /> HTML
                  </TabsTrigger>
                  <TabsTrigger
                    value="preview"
                    className="h-7 gap-1 text-xs"
                  >
                    <Eye className="h-3.5 w-3.5" /> Preview
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            {activeTab === 'visual' && (
              <EmailEditor
                content={htmlBody}
                onChange={handleHtmlChange}
                variables={variables}
                placeholder="Start writing your email template..."
              />
            )}

            {activeTab === 'html' && (
              <Textarea
                value={htmlBody}
                onChange={(e) => setHtmlBody(e.target.value)}
                rows={20}
                className="font-mono text-xs"
                placeholder="<div>Your HTML here...</div>"
              />
            )}

            {activeTab === 'preview' && (
              <div className="min-h-[400px] rounded-md border bg-white p-4">
                <div
                  dangerouslySetInnerHTML={{ __html: htmlBody }}
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
