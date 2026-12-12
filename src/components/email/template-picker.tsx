"use client"

import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import type { EmailTemplate, EmailTemplateCategory } from '@/types/email-templates'
import { EMAIL_TEMPLATE_CATEGORIES } from '@/types/email-templates'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FileText, Search, Star, Loader2 } from 'lucide-react'

interface TemplatePickerProps {
  onSelect: (template: EmailTemplate) => void
  trigger?: React.ReactNode
  category?: EmailTemplateCategory
}

export function TemplatePicker({ onSelect, trigger, category: filterCategory }: TemplatePickerProps) {
  const { accountId } = useAuth()
  const [open, setOpen] = useState(false)
  const [templates, setTemplates] = useState<EmailTemplate[]>([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>(filterCategory || 'all')

  useEffect(() => {
    if (!open) return
    setLoading(true)
    const params = new URLSearchParams()
    if (accountId) params.set('account_id', accountId)
    fetch(`/api/email/templates?${params}`)
      .then((r) => r.json())
      .then((d) => setTemplates(d.templates ?? []))
      .catch(() => setTemplates([]))
      .finally(() => setLoading(false))
  }, [open, accountId])

  const filtered = templates.filter((t) => {
    if (category !== 'all' && t.category !== category) return false
    if (search && !t.name.toLowerCase().includes(search.toLowerCase()) &&
        !t.subject.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const handleSelect = (template: EmailTemplate) => {
    onSelect(template)
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm" className="gap-1.5">
            <FileText className="h-3.5 w-3.5" /> Choose Template
          </Button>
        )}
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Choose Email Template</SheetTitle>
        </SheetHeader>

        <div className="mt-4 space-y-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search templates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8"
              />
            </div>
            {!filterCategory && (
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {EMAIL_TEMPLATE_CATEGORIES.map((c) => (
                    <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No templates found. Create one in Email Templates.
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleSelect(t)}
                  className="w-full rounded-lg border p-3 text-left transition-colors hover:bg-accent/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm truncate">{t.name}</span>
                        {t.is_preset && (
                          <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground truncate">
                        Subject: {t.subject}
                      </p>
                    </div>
                    <Badge variant="secondary" className="shrink-0 text-[10px]">
                      {t.category}
                    </Badge>
                  </div>
                  {t.variables.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {t.variables.slice(0, 4).map((v) => (
                        <span key={v} className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-mono">
                          {`{{${v}}}`}
                        </span>
                      ))}
                      {t.variables.length > 4 && (
                        <span className="text-[10px] text-muted-foreground">+{t.variables.length - 4} more</span>
                      )}
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
