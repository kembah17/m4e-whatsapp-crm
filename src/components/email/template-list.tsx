"use client"

import { useEffect, useState, useCallback } from 'react'
import { useAuth } from '@/hooks/use-auth'
import {
  listTemplates,
  deleteTemplate,
  duplicateTemplate,
  type ListTemplatesOptions,
} from '@/lib/email/template-service'
import type { EmailTemplate, EmailTemplateCategory } from '@/types/email-templates'
import { EMAIL_TEMPLATE_CATEGORIES } from '@/types/email-templates'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
  Copy,
  Eye,
  Loader2,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { TemplatePreview } from './template-preview'

interface TemplateListProps {
  onEdit?: (template: EmailTemplate) => void
  onCreateNew?: () => void
  /** When true, shows a "Select" action instead of "Edit" — used in pickers */
  selectionMode?: boolean
  onSelect?: (template: EmailTemplate) => void
}

export default function TemplateList({
  onEdit,
  onCreateNew,
  selectionMode = false,
  onSelect,
}: TemplateListProps) {
  const { profile } = useAuth()
  const [templates, setTemplates] = useState<EmailTemplate[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<EmailTemplateCategory | 'all'>('all')
  const [previewTemplate, setPreviewTemplate] = useState<EmailTemplate | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<EmailTemplate | null>(null)
  const [deleting, setDeleting] = useState(false)

  const accountId = profile?.account_id

  const fetchTemplates = useCallback(async () => {
    if (!accountId) return
    setLoading(true)
    try {
      const opts: ListTemplatesOptions = {
        accountId,
        includePresets: true,
        activeOnly: false,
      }
      if (category !== 'all') opts.category = category
      if (search.trim()) opts.search = search.trim()
      const data = await listTemplates(opts)
      setTemplates(data)
    } catch (err) {
      console.error('Failed to load templates:', err)
    } finally {
      setLoading(false)
    }
  }, [accountId, category, search])

  useEffect(() => {
    fetchTemplates()
  }, [fetchTemplates])

  const handleDuplicate = async (template: EmailTemplate) => {
    if (!accountId) return
    try {
      await duplicateTemplate(template.id, accountId)
      await fetchTemplates()
    } catch (err) {
      console.error('Failed to duplicate template:', err)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteTemplate(deleteTarget.id)
      setDeleteTarget(null)
      await fetchTemplates()
    } catch (err) {
      console.error('Failed to delete template:', err)
    } finally {
      setDeleting(false)
    }
  }

  const categoryColor = (cat: EmailTemplateCategory): string => {
    const colors: Record<string, string> = {
      reactivation: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
      nurture: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      welcome: 'bg-green-500/10 text-green-400 border-green-500/30',
      promotion: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
      notification: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
      follow_up: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
      feedback: 'bg-pink-500/10 text-pink-400 border-pink-500/30',
      appointment: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
      payment: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      general: 'bg-gray-500/10 text-gray-400 border-gray-500/30',
    }
    return colors[cat] ?? colors.general
  }

  // ── Stats ────────────────────────────────────────────────
  const presetCount = templates.filter((t) => t.is_preset).length
  const customCount = templates.filter((t) => !t.is_preset).length

  return (
    <div className="space-y-4">
      {/* Stats bar */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span>{templates.length} template{templates.length !== 1 ? 's' : ''}</span>
        <span className="text-border">|</span>
        <span className="flex items-center gap-1">
          <Sparkles className="h-3 w-3" /> {presetCount} preset{presetCount !== 1 ? 's' : ''}
        </span>
        <span className="text-border">|</span>
        <span>{customCount} custom</span>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search templates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as EmailTemplateCategory | 'all')}
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {EMAIL_TEMPLATE_CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {!selectionMode && (
          <Button onClick={onCreateNew} size="sm">
            <Plus className="h-4 w-4 mr-1" /> New Template
          </Button>
        )}
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : templates.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <p className="text-lg font-medium">No templates found</p>
          <p className="text-sm mt-1">
            {search || category !== 'all'
              ? 'Try adjusting your filters'
              : 'Create your first email template to get started'}
          </p>
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[300px]">Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead className="text-center">Variables</TableHead>
                <TableHead className="text-center">Used</TableHead>
                <TableHead className="w-[60px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {templates.map((template) => (
                <TableRow
                  key={template.id}
                  className={selectionMode ? 'cursor-pointer hover:bg-muted/50' : ''}
                  onClick={
                    selectionMode ? () => onSelect?.(template) : undefined
                  }
                >
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div>
                        <p className="font-medium text-sm">{template.name}</p>
                        {template.is_preset && (
                          <Badge
                            variant="outline"
                            className="text-[10px] px-1.5 py-0 mt-0.5 border-primary/30 text-primary"
                          >
                            <Sparkles className="h-2.5 w-2.5 mr-0.5" />
                            Preset
                          </Badge>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`text-xs ${categoryColor(template.category)}`}
                    >
                      {template.category.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm text-muted-foreground truncate max-w-[250px]">
                      {template.subject}
                    </p>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-xs text-muted-foreground">
                      {template.variables.length}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {template.usage_count}
                    </span>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation()
                            setPreviewTemplate(template)
                          }}
                        >
                          <Eye className="h-4 w-4 mr-2" /> Preview
                        </DropdownMenuItem>
                        {selectionMode && (
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation()
                              onSelect?.(template)
                            }}
                          >
                            <Plus className="h-4 w-4 mr-2" /> Select
                          </DropdownMenuItem>
                        )}
                        {!template.is_preset && !selectionMode && (
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation()
                              onEdit?.(template)
                            }}
                          >
                            <Pencil className="h-4 w-4 mr-2" /> Edit
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDuplicate(template)
                          }}
                        >
                          <Copy className="h-4 w-4 mr-2" /> Duplicate
                        </DropdownMenuItem>
                        {!template.is_preset && !selectionMode && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={(e) => {
                                e.stopPropagation()
                                setDeleteTarget(template)
                              }}
                            >
                              <Trash2 className="h-4 w-4 mr-2" /> Delete
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Preview dialog */}
      {previewTemplate && (
        <TemplatePreview
          template={previewTemplate}
          open={!!previewTemplate}
          onClose={() => setPreviewTemplate(null)}
        />
      )}

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete template?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete &ldquo;{deleteTarget?.name}&rdquo;.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? (
                <Loader2 className="h-4 w-4 animate-spin mr-1" />
              ) : (
                <Trash2 className="h-4 w-4 mr-1" />
              )}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
