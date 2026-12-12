"use client"

import type { EmailTemplate } from '@/types/email-templates'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Code, Eye, FileText, Sparkles } from 'lucide-react'

interface TemplatePreviewProps {
  template: EmailTemplate
  open: boolean
  onClose: () => void
}

export function TemplatePreview({ template, open, onClose }: TemplatePreviewProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {template.name}
            {template.is_preset && (
              <Badge
                variant="outline"
                className="text-xs border-primary/30 text-primary"
              >
                <Sparkles className="h-3 w-3 mr-1" />
                Preset
              </Badge>
            )}
          </DialogTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="outline" className="text-xs">
              {template.category.replace('_', ' ')}
            </Badge>
            <span>·</span>
            <span>Subject: {template.subject}</span>
          </div>
        </DialogHeader>

        {/* Variables */}
        {template.variables.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap px-1">
            <span className="text-xs text-muted-foreground">Variables:</span>
            {template.variables.map((v) => (
              <Badge key={v} variant="secondary" className="text-xs font-mono">
                {'{{'}}{v}{{'}}'}}
              </Badge>
            ))}
          </div>
        )}

        {/* Content tabs */}
        <Tabs defaultValue="preview" className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="w-fit">
            <TabsTrigger value="preview" className="gap-1">
              <Eye className="h-3.5 w-3.5" /> Preview
            </TabsTrigger>
            <TabsTrigger value="html" className="gap-1">
              <Code className="h-3.5 w-3.5" /> HTML
            </TabsTrigger>
            <TabsTrigger value="text" className="gap-1">
              <FileText className="h-3.5 w-3.5" /> Plain Text
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="preview"
            className="flex-1 overflow-auto mt-3 rounded-md border bg-white"
          >
            <div
              className="p-4"
              dangerouslySetInnerHTML={{ __html: template.html_body }}
            />
          </TabsContent>

          <TabsContent
            value="html"
            className="flex-1 overflow-auto mt-3"
          >
            <pre className="p-4 rounded-md border bg-muted text-xs font-mono whitespace-pre-wrap break-all">
              {template.html_body}
            </pre>
          </TabsContent>

          <TabsContent
            value="text"
            className="flex-1 overflow-auto mt-3"
          >
            <pre className="p-4 rounded-md border bg-muted text-sm whitespace-pre-wrap">
              {template.text_body || '(No plain text version)'}
            </pre>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
