"use client"

import { FileText } from 'lucide-react'
import TemplateList from '@/components/email/template-list'

export default function EmailTemplatesPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <FileText className="h-6 w-6" /> Email Templates
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage reusable email templates for campaigns, broadcasts, and automations.
          Use presets or create your own.
        </p>
      </div>

      <TemplateList
        onEdit={(template) => {
          // Phase 2: Navigate to TipTap editor
          console.log('Edit template:', template.id)
        }}
        onCreateNew={() => {
          // Phase 2: Navigate to TipTap editor in create mode
          console.log('Create new template')
        }}
      />
    </div>
  )
}
