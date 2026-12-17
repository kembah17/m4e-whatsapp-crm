'use client'

import { useState, useCallback, useRef, useEffect, type DragEvent, type ChangeEvent } from 'react'
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  Loader2, Upload, ArrowLeft, ArrowRight, Check, X, AlertTriangle,
  Trash2, Pencil, Save, Download, Camera, Undo2, CheckCircle2,
  XCircle, Copy, Smartphone,
} from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '@/hooks/use-auth'
import { createClient } from '@/lib/supabase/client'
import { formatCurrency } from '@/lib/currency'
import { getEnabledItemTypes, getItemTypeLabel } from '@/lib/industry/item-type-config'
import type { ItemType } from '@/types'
import type {
  BaseImportItem, ReviewItem, ColumnDef, ColumnType, ImportConfig,
  ImportSourceId, ImportSourceDef, ImportResult, WizardStep,
  UnifiedImportWizardProps, FileProcessingStatus, FileProcessingState,
} from './import-types'
import { STEP_LABELS } from './import-types'
import { getSourceDefs } from './import-sources'

// ── Helpers ─────────────────────────────────────────────────

function ConfidenceDot({ value }: { value: number }) {
  const color = value >= 0.8 ? 'bg-emerald-500' : value >= 0.5 ? 'bg-amber-500' : 'bg-red-500'
  return (
    <Tooltip>
      <TooltipTrigger>
        <span className={`inline-block h-2.5 w-2.5 rounded-full ${color}`} />
      </TooltipTrigger>
      <TooltipContent side="top">{Math.round(value * 100)}% confidence</TooltipContent>
    </Tooltip>
  )
}

function StepIndicator({ current }: { current: WizardStep }) {
  return (
    <div className="flex items-center justify-between px-2 py-3">
      {STEP_LABELS.map((label, i) => {
        const stepNum = (i + 1) as WizardStep
        const done = stepNum < current
        const active = stepNum === current
        return (
          <div key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                  done ? 'bg-primary text-primary-foreground'
                    : active ? 'bg-primary text-primary-foreground ring-2 ring-primary/30'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : stepNum}
              </div>
              <span className={`text-[10px] leading-tight ${active ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                {label}
              </span>
            </div>
            {i < 3 && (
              <div className={`mx-1 h-px flex-1 ${done ? 'bg-primary' : 'bg-border'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      resolve(result.split(',')[1] || result)
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsText(file)
  })
}

/** Compress an image file using canvas. Returns a compressed Blob. */
async function compressImage(file: File, maxDimension = 2048, quality = 0.8): Promise<{ blob: Blob; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      URL.revokeObjectURL(url)
      let { width, height } = img
      if (width > maxDimension || height > maxDimension) {
        const ratio = Math.min(maxDimension / width, maxDimension / height)
        width = Math.round(width * ratio)
        height = Math.round(height * ratio)
      }
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      if (!ctx) { reject(new Error('Canvas not supported')); return }
      ctx.drawImage(img, 0, 0, width, height)
      canvas.toBlob(
        (blob) => {
          if (blob) resolve({ blob, mimeType: 'image/jpeg' })
          else reject(new Error('Compression failed'))
        },
        'image/jpeg',
        quality
      )
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Failed to load image')) }
    img.src = url
  })
}

/** Read a file as base64, with optional image compression */
async function readFileAsBase64Compressed(file: File, compress = false): Promise<{ base64: string; mimeType: string }> {
  if (compress && file.type.startsWith('image/')) {
    try {
      const { blob, mimeType } = await compressImage(file)
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => {
          const result = reader.result as string
          resolve({ base64: result.split(',')[1] || result, mimeType })
        }
        reader.onerror = reject
        reader.readAsDataURL(blob)
      })
    } catch {
      // Fall back to uncompressed
    }
  }
  const base64 = await readFileAsBase64(file)
  const mimeType = file.type || IMAGE_EXTENSIONS['.' + (file.name.split('.').pop()?.toLowerCase() || '')] || 'image/jpeg'
  return { base64, mimeType }
}

/** Common image MIME types for fallback detection */
const IMAGE_EXTENSIONS: Record<string, string> = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.gif': 'image/gif', '.webp': 'image/webp', '.bmp': 'image/bmp',
  '.tiff': 'image/tiff', '.tif': 'image/tiff', '.heic': 'image/heic',
  '.heif': 'image/heif', '.avif': 'image/avif', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
}

/** Check if a file matches the accepted formats */
function fileMatchesAccept(file: File, accept?: string): boolean {
  if (!accept) return true
  const acceptParts = accept.split(',').map(a => a.trim().toLowerCase())
  const fileName = file.name.toLowerCase()
  const fileType = file.type.toLowerCase()
  const fileExt = '.' + (fileName.split('.').pop() || '')

  return acceptParts.some(part => {
    if (part.startsWith('.')) {
      // Extension match: .csv, .xlsx, .vcf, .jpg etc.
      return fileName.endsWith(part)
    }
    if (part.endsWith('/*')) {
      // MIME wildcard: image/*
      const prefix = part.replace('/*', '')
      if (fileType && fileType.startsWith(prefix + '/')) return true
      // Fallback: some browsers report empty MIME for HEIC, TIFF etc.
      // Check if the extension maps to a known type in this category
      if (!fileType && prefix === 'image') {
        return fileExt in IMAGE_EXTENSIONS
      }
      return false
    }
    // Exact MIME match
    return fileType === part
  })
}

/** Get human-readable format label from file extension */
function getFileFormatBadge(fileName: string): { label: string; color: string } {
  const ext = fileName.split('.').pop()?.toLowerCase() || ''
  const formats: Record<string, { label: string; color: string }> = {
    csv: { label: 'CSV', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    txt: { label: 'TXT', color: 'bg-slate-100 text-slate-700 border-slate-200' },
    jpg: { label: 'JPG', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    jpeg: { label: 'JPEG', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    png: { label: 'PNG', color: 'bg-purple-100 text-purple-700 border-purple-200' },
    gif: { label: 'GIF', color: 'bg-pink-100 text-pink-700 border-pink-200' },
    webp: { label: 'WebP', color: 'bg-teal-100 text-teal-700 border-teal-200' },
    bmp: { label: 'BMP', color: 'bg-orange-100 text-orange-700 border-orange-200' },
    tiff: { label: 'TIFF', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    tif: { label: 'TIFF', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    heic: { label: 'HEIC', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
    heif: { label: 'HEIF', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
    avif: { label: 'AVIF', color: 'bg-cyan-100 text-cyan-700 border-cyan-200' },
    svg: { label: 'SVG', color: 'bg-rose-100 text-rose-700 border-rose-200' },
    ico: { label: 'ICO', color: 'bg-gray-100 text-gray-700 border-gray-200' },
    xlsx: { label: 'Excel', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    xls: { label: 'Excel', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    vcf: { label: 'vCard', color: 'bg-purple-100 text-purple-700 border-purple-200' },
    jpg: { label: 'Image', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    jpeg: { label: 'Image', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    png: { label: 'Image', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    webp: { label: 'Image', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    heic: { label: 'Image', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  }
  return formats[ext] || { label: ext.toUpperCase(), color: 'bg-gray-100 text-gray-700 border-gray-200' }
}

/** Format file size for display */
function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function formatCellValue<T extends BaseImportItem>(
  value: unknown, col: ColumnDef<T>, row: T,
): string {
  if (value == null || value === '') return '—'
  if (col.format) return col.format(value, row)
  switch (col.type) {
    case 'currency': return formatCurrency(Number(value) || 0)
    case 'tags': return Array.isArray(value) ? (value as string[]).join(', ') : String(value)
    default: return String(value)
  }
}

// ── Main Component ──────────────────────────────────────────

export function UnifiedImportWizard<T extends BaseImportItem>({
  open, onOpenChange, onImported, config,
}: UnifiedImportWizardProps<T>) {
  const [step, setStep] = useState<WizardStep>(1)
  const [selectedSource, setSelectedSource] = useState<ImportSourceId | null>(null)
  const [items, setItems] = useState<ReviewItem<T>[]>([])
  const [files, setFiles] = useState<File[]>([])
  const [textInput, setTextInput] = useState('')
  const [urlInput, setUrlInput] = useState('')
  const [processing, setProcessing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveProgress, setSaveProgress] = useState(0)
  const [result, setResult] = useState<ImportResult | null>(null)
  const [updateExisting, setUpdateExisting] = useState(false)
  const [tagName, setTagName] = useState('')
  const [itemType, setItemType] = useState<ItemType | undefined>()
  const [error, setError] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [guideMode, setGuideMode] = useState(false)
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.5)
  const [lastSaveResponse, setLastSaveResponse] = useState<Record<string, unknown> | null>(null)
  const [fileStatuses, setFileStatuses] = useState<FileProcessingStatus[]>([])
  const [batchComplete, setBatchComplete] = useState(false)
  const [partialItems, setPartialItems] = useState<T[]>([])
  const fileRef = useRef<HTMLInputElement>(null)
  const cameraRef = useRef<HTMLInputElement>(null)
  const { accountId } = useAuth()
  const visibleColumns = config.columns.filter(c => c.visible)

  const reset = useCallback(() => {
    setStep(1)
    setSelectedSource(null)
    setItems([])
    setFiles([])
    setTextInput('')
    setUrlInput('')
    setProcessing(false)
    setSaving(false)
    setSaveProgress(0)
    setResult(null)
    setUpdateExisting(false)
    setTagName('')
    setItemType(undefined)
    setError(null)
    setDragOver(false)
    setGuideMode(false)
    setFileStatuses([])
    setBatchComplete(false)
    setPartialItems([])
    setConfidenceThreshold(0.5)
    setLastSaveResponse(null)
  }, [])

  useEffect(() => {
    if (!open) reset()
  }, [open, reset])

  // Auto-deselect rows below confidence threshold
  useEffect(() => {
    if (step !== 3 || items.length === 0) return
    setItems(prev => prev.map(r => ({
      ...r,
      selected: r.data.confidence >= confidenceThreshold ? r.selected : false,
    })))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [confidenceThreshold, step])

  const sourceDefs = getSourceDefs(config.sources)
  const activeDef = selectedSource ? sourceDefs.find(s => s.id === selectedSource) : null

  const handleClose = useCallback(() => {
    if (step > 1 && items.length > 0 && step < 4) {
      if (!window.confirm('You have unsaved import data. Close anyway?')) return
    }
    onOpenChange(false)
  }, [step, items.length, onOpenChange])

  // ── Step 2: Process ───────────────────────────────────────

  const processSource = useCallback(async () => {
    if (!selectedSource || !activeDef || !accountId) return
    setStep(2)
    setProcessing(true)
    setError(null)

    try {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) throw new Error('Not authenticated')

      const endpointMap: Partial<Record<ImportSourceId, string | undefined>> = {
        csv: config.endpoints.csv,
        excel: config.endpoints.excel,
        ocr: config.endpoints.ocr,
        text: config.endpoints.text,
        vcf: config.endpoints.vcf,
        'google-sheets': config.endpoints.googleSheets,
      }
      const endpoint = endpointMap[selectedSource]
      if (!endpoint) throw new Error(`No endpoint for source: ${selectedSource}`)

      const headers: Record<string, string> = {
        Authorization: `Bearer ${session.access_token}`,
      }

      // Process each file (or text/url input) and merge all parsed items
      let allParsed: T[] = []

      if (activeDef.isTextInput) {
        headers['Content-Type'] = 'application/json'
        const body = JSON.stringify({ text: textInput, account_id: accountId })
        const res = await fetch(endpoint, { method: 'POST', headers, body })
        if (!res.ok) {
          const err = await res.json().catch(() => ({ error: res.statusText }))
          throw new Error(err.error || err.message || `Server error ${res.status}`)
        }
        const json = await res.json()
        allParsed = (json[config.responseKey] ?? []) as T[]
      } else if (activeDef.isUrlInput) {
        headers['Content-Type'] = 'application/json'
        const body = JSON.stringify({ url: urlInput, account_id: accountId })
        const res = await fetch(endpoint, { method: 'POST', headers, body })
        if (!res.ok) {
          const err = await res.json().catch(() => ({ error: res.statusText }))
          throw new Error(err.error || err.message || `Server error ${res.status}`)
        }
        const json = await res.json()
        allParsed = (json[config.responseKey] ?? []) as T[]
      } else if (files.length > 0) {
        // Smart Batch Processing: per-file progress, throttling, partial recovery
        const statuses: FileProcessingStatus[] = files.map(f => ({
          fileName: f.name,
          state: 'pending' as FileProcessingState,
          itemsExtracted: 0,
          retryCount: 0,
        }))
        setFileStatuses(statuses)
        setBatchComplete(false)

        const collectedItems: T[] = []

        for (let idx = 0; idx < files.length; idx++) {
          const currentFile = files[idx]

          // Update status to processing
          setFileStatuses(prev => prev.map((s, i) =>
            i === idx ? { ...s, state: 'processing' } : s
          ))

          // Throttle: wait 1500ms between requests (except first)
          if (idx > 0) {
            await new Promise(resolve => setTimeout(resolve, 1500))
          }

          try {
            let body: FormData | string
            const reqHeaders = { ...headers }

            if (activeDef.useFormData) {
              const fd = new FormData()
              fd.append('file', currentFile)
              fd.append('account_id', accountId)
              body = fd
            } else if (activeDef.readAsBase64) {
              const { base64, mimeType: compressedMime } = await readFileAsBase64Compressed(currentFile, true)
              reqHeaders['Content-Type'] = 'application/json'
              body = JSON.stringify({ imageBase64: base64, mimeType: compressedMime, account_id: accountId })
            } else {
              const text = await readFileAsText(currentFile)
              reqHeaders['Content-Type'] = 'application/json'
              body = JSON.stringify({ content: text, account_id: accountId })
            }

            const res = await fetch(endpoint, { method: 'POST', headers: reqHeaders, body })
            if (!res.ok) {
              const err = await res.json().catch(() => ({ error: res.statusText }))
              throw new Error(err.error || err.message || `Server error ${res.status}`)
            }
            const json = await res.json()
            const fileParsed = (json[config.responseKey] ?? []) as T[]
            collectedItems.push(...fileParsed)

            // Update status to success
            setFileStatuses(prev => prev.map((s, i) =>
              i === idx ? { ...s, state: 'success', itemsExtracted: fileParsed.length } : s
            ))
          } catch (fileErr) {
            const errMsg = fileErr instanceof Error ? fileErr.message : 'Processing failed'
            // Update status to failed - DO NOT throw, continue to next file
            setFileStatuses(prev => prev.map((s, i) =>
              i === idx ? { ...s, state: 'failed', error: errMsg } : s
            ))
            toast.warning(`File "${currentFile.name}" failed: ${errMsg}`)
          }
        }

        setBatchComplete(true)
        allParsed = collectedItems

        // If all files failed, throw to trigger error handling
        if (collectedItems.length === 0 && files.length > 0) {
          const failedCount = files.length
          throw new Error(`All ${failedCount} files failed to process. Check individual file errors above.`)
        }

        // If partial success with failures, stay on step 2 for user decision
        const hasFailures = statuses.length > collectedItems.length || collectedItems.length < files.length
        if (hasFailures && collectedItems.length > 0) {
          setPartialItems(collectedItems)
          setProcessing(false)
          return // Stay on step 2 - user clicks "Continue" or "Retry"
        }
      } else {
        throw new Error('No input provided')
      }

      const parsed = allParsed
      if (!parsed.length) throw new Error('No items found in the uploaded data')

      const dupResults = await config.checkDuplicates(parsed, accountId)

      const reviewItems: ReviewItem<T>[] = parsed.map((data, i) => {
        const dup = dupResults[i]
        const validationError = config.validateItem?.(data)
        const item: ReviewItem<T> = {
          data: validationError
            ? { ...data, warnings: [...(data.warnings || []), validationError] }
            : data,
          selected: !dup?.isDuplicate,
          isDuplicate: dup?.isDuplicate ?? false,
          editing: false,
          originalIndex: i,
        }
        return item
      })

      setItems(reviewItems)
      setStep(3)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Processing failed'
      toast.error(msg)
      setError(msg)
      setStep(1)
    } finally {
      setProcessing(false)
    }
  }, [selectedSource, activeDef, accountId, files, textInput, urlInput, config])

  // ── Retry Failed Files ─────────────────────────────────────

  const retryFailedFiles = useCallback(async () => {
    if (!selectedSource || !activeDef || !accountId) return
    setProcessing(true)

    const supabase = createClient()
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) { setProcessing(false); return }

    const endpointMap: Partial<Record<ImportSourceId, string | undefined>> = {
      csv: config.endpoints.csv,
      excel: config.endpoints.excel,
      ocr: config.endpoints.ocr,
      text: config.endpoints.text,
      vcf: config.endpoints.vcf,
      'google-sheets': config.endpoints.googleSheets,
    }
    const endpoint = endpointMap[selectedSource]
    if (!endpoint) { setProcessing(false); return }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${session.access_token}`,
    }

    const failedIndices = fileStatuses
      .map((s, i) => s.state === 'failed' ? i : -1)
      .filter(i => i >= 0)

    const additionalItems: T[] = []

    for (let fi = 0; fi < failedIndices.length; fi++) {
      const idx = failedIndices[fi]
      const currentFile = files[idx]
      setFileStatuses(prev => prev.map((s, i) =>
        i === idx ? { ...s, state: 'retrying', retryCount: s.retryCount + 1 } : s
      ))

      if (fi > 0) {
        await new Promise(resolve => setTimeout(resolve, 1500))
      }

      try {
        let body: FormData | string
        const reqHeaders = { ...headers }

        if (activeDef.useFormData) {
          const fd = new FormData()
          fd.append('file', currentFile)
          fd.append('account_id', accountId)
          body = fd
        } else if (activeDef.readAsBase64) {
          const { base64, mimeType: compressedMime } = await readFileAsBase64Compressed(currentFile, true)
          reqHeaders['Content-Type'] = 'application/json'
          body = JSON.stringify({ imageBase64: base64, mimeType: compressedMime, account_id: accountId })
        } else {
          const text = await readFileAsText(currentFile)
          reqHeaders['Content-Type'] = 'application/json'
          body = JSON.stringify({ content: text, account_id: accountId })
        }

        const res = await fetch(endpoint, { method: 'POST', headers: reqHeaders, body })
        if (!res.ok) {
          const err = await res.json().catch(() => ({ error: res.statusText }))
          throw new Error(err.error || err.message || `Server error ${res.status}`)
        }
        const json = await res.json()
        const fileParsed = (json[config.responseKey] ?? []) as T[]
        additionalItems.push(...fileParsed)

        setFileStatuses(prev => prev.map((s, i) =>
          i === idx ? { ...s, state: 'success', itemsExtracted: fileParsed.length, error: undefined } : s
        ))
      } catch (fileErr) {
        const errMsg = fileErr instanceof Error ? fileErr.message : 'Retry failed'
        setFileStatuses(prev => prev.map((s, i) =>
          i === idx ? { ...s, state: 'failed', error: errMsg } : s
        ))
      }
    }

    // Merge additional items into existing partial items and review items
    if (additionalItems.length > 0) {
      setPartialItems(prev => [...prev, ...additionalItems])
      if (items.length > 0) {
        // Already on review step - merge into review items
        const dupResults = await config.checkDuplicates(additionalItems, accountId)
        const newReviewItems: ReviewItem<T>[] = additionalItems.map((data, i) => {
          const dup = dupResults[i]
          const validationError = config.validateItem?.(data)
          return {
            data: validationError ? { ...data, warnings: [...(data.warnings || []), validationError] } : data,
            selected: !dup?.isDuplicate,
            isDuplicate: dup?.isDuplicate ?? false,
            editing: false,
            originalIndex: items.length + i,
          }
        })
        setItems(prev => [...prev, ...newReviewItems])
        toast.success(`Recovered ${additionalItems.length} items from ${failedIndices.length} retried files`)
      } else {
        toast.success(`Recovered ${additionalItems.length} items from retried files`)
      }
    }

    setProcessing(false)
  }, [selectedSource, activeDef, accountId, files, fileStatuses, items, config])

  // ── Continue with Partial Results ──────────────────────────

  const continueWithPartialResults = useCallback(async () => {
    if (!accountId || partialItems.length === 0) return
    setProcessing(true)
    try {
      const dupResults = await config.checkDuplicates(partialItems, accountId)
      const reviewItems: ReviewItem<T>[] = partialItems.map((data, i) => {
        const dup = dupResults[i]
        const validationError = config.validateItem?.(data)
        return {
          data: validationError ? { ...data, warnings: [...(data.warnings || []), validationError] } : data,
          selected: !dup?.isDuplicate,
          isDuplicate: dup?.isDuplicate ?? false,
          editing: false,
          originalIndex: i,
        }
      })
      setItems(reviewItems)
      setStep(3)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Processing failed'
      toast.error(msg)
    } finally {
      setProcessing(false)
    }
  }, [accountId, partialItems, config])

  // ── Step 4: Save ──────────────────────────────────────────

  const saveItems = useCallback(async () => {
    if (!accountId) return
    setSaving(true)
    setSaveProgress(10)
    setStep(4)

    try {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) throw new Error('Not authenticated')

      const selected = items.filter(r => r.selected)
      const newItems = selected.filter(r => !r.isDuplicate).map(r => r.data)
      const updateItems = updateExisting
        ? selected.filter(r => r.isDuplicate).map(r => r.data)
        : []

      setSaveProgress(30)

      const payload = config.buildSavePayload(newItems, updateItems, { tagName: tagName || undefined, itemType })
      const res = await fetch(config.endpoints.save, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ ...payload, account_id: accountId }),
      })

      setSaveProgress(70)

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: res.statusText }))
        throw new Error(err.error || err.message || `Save failed (${res.status})`)
      }

      const json = await res.json()
      setLastSaveResponse(json)
      const importResult = config.parseSaveResponse(json)
      setSaveProgress(100)
      setResult(importResult)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Import failed'
      toast.error(msg)
      setResult({ imported: 0, updated: 0, duplicates: 0, failed: items.filter(r => r.selected).length, errors: [{ row: 0, identifier: '', reason: msg }] })
      setSaveProgress(100)
    } finally {
      setSaving(false)
    }
  }, [accountId, items, updateExisting, tagName, itemType, config])

  // ── Undo ──────────────────────────────────────────────────

  const handleUndo = useCallback(async () => {
    if (!config.endpoints.undo || !accountId) return
    try {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) return

      // Build undo body based on data type
      const undoBody: Record<string, unknown> = { account_id: accountId }
      if (lastSaveResponse?.tagName) {
        undoBody.tagName = lastSaveResponse.tagName
      }
      if (lastSaveResponse?.importedIds) {
        undoBody.importedIds = lastSaveResponse.importedIds
      }

      const res = await fetch(config.endpoints.undo, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify(undoBody),
      })
      if (res.ok) {
        const data = await res.json()
        toast.success(data.message || 'Import undone')
        setResult(null)
        setStep(1)
        reset()
      } else {
        const data = await res.json().catch(() => ({}))
        toast.error(data.error || 'Undo failed')
      }
    } catch { toast.error('Undo failed') }
  }, [config.endpoints.undo, accountId, lastSaveResponse, reset])

  // ── Template Download ─────────────────────────────────────

  const downloadTemplate = useCallback(async () => {
    if (!config.endpoints.template) return
    try {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) return
      const res = await fetch(config.endpoints.template, {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      if (!res.ok) throw new Error('Download failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${config.dataType}-template.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch { toast.error('Template download failed') }
  }, [config.endpoints.template, config.dataType])

  // ── Review Helpers ────────────────────────────────────────

  const toggleAll = useCallback(() => {
    const allSelected = items.every(r => r.selected)
    setItems(prev => prev.map(r => ({ ...r, selected: !allSelected })))
  }, [items])

  const toggleOne = useCallback((idx: number) => {
    setItems(prev => prev.map((r, i) => i === idx ? { ...r, selected: !r.selected } : r))
  }, [])

  const deleteRow = useCallback((idx: number) => {
    setItems(prev => prev.filter((_, i) => i !== idx))
  }, [])

  const deleteSelected = useCallback(() => {
    setItems(prev => prev.filter(r => !r.selected))
  }, [])

  const toggleEdit = useCallback((idx: number) => {
    setItems(prev => prev.map((r, i) => i === idx ? { ...r, editing: !r.editing } : r))
  }, [])

  const updateCell = useCallback((idx: number, key: string, value: unknown) => {
    setItems(prev => prev.map((r, i) =>
      i === idx ? { ...r, data: { ...r.data, [key]: value } } : r
    ))
  }, [])

  // ── Counts ────────────────────────────────────────────────

  const selectedCount = items.filter(r => r.selected).length
  const dupCount = items.filter(r => r.isDuplicate).length
  const warnCount = items.filter(r => r.data.warnings?.length).length
  const importableCount = updateExisting
    ? selectedCount
    : items.filter(r => r.selected && !r.isDuplicate).length

  // ── File Handlers ─────────────────────────────────────────

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files
    if (selected && selected.length > 0) {
      const acceptFilter = guideMode ? '.vcf' : activeDef?.accept
      const allSelected = Array.from(selected)
      const valid = allSelected.filter(f => fileMatchesAccept(f, acceptFilter))
      const rejected = allSelected.length - valid.length
      if (rejected > 0) {
        toast.warning(`${rejected} file${rejected > 1 ? 's' : ''} skipped — wrong format`)
      }
      if (valid.length > 0) {
        setFiles(prev => [...prev, ...valid])
      }
    }
    // Reset input so re-selecting the same file(s) triggers onChange
    e.target.value = ''
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files
    if (dropped && dropped.length > 0) {
      const acceptFilter = guideMode ? '.vcf' : activeDef?.accept
      const allDropped = Array.from(dropped)
      const valid = allDropped.filter(f => fileMatchesAccept(f, acceptFilter))
      const rejected = allDropped.length - valid.length
      if (rejected > 0) {
        const formats = acceptFilter || 'supported formats'
        toast.warning(`${rejected} file${rejected > 1 ? 's' : ''} skipped — only ${formats} accepted`)
      }
      if (valid.length > 0) {
        setFiles(prev => [...prev, ...valid])
      }
    }
  }

  const canProceed = activeDef
    ? activeDef.isFileUpload ? files.length > 0
      : activeDef.isTextInput ? textInput.trim().length > 10
      : activeDef.isUrlInput ? urlInput.trim().startsWith('http')
      : false
    : false

  // ── Render Input for Source ───────────────────────────────

  const renderSourceInput = () => {
    if (!activeDef) return null

    if (activeDef.isGuide && !guideMode) {
      return (
        <div className="space-y-4 rounded-lg border border-border bg-muted/30 p-4">
          <h4 className="font-medium flex items-center gap-2">
            <Smartphone className="h-4 w-4" /> Export from your phone
          </h4>
          <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
            <li>Open your phone&apos;s <strong>Contacts</strong> app</li>
            <li>Select contacts to export (or select all)</li>
            <li>Share / Export as <strong>.vcf</strong> file</li>
            <li>Upload the .vcf file below</li>
          </ol>
          <Button variant="outline" size="sm" onClick={() => setGuideMode(true)}>
            <Upload className="mr-2 h-3.5 w-3.5" /> Upload VCF File
          </Button>
        </div>
      )
    }

    if (activeDef.isFileUpload || guideMode) {
      return (
        <div className="space-y-3">
          <div
            className={`relative flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 transition-colors ${
              dragOver ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
            }`}
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
            onClick={() => fileRef.current?.click()}
          >
            <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
            {files.length > 0 ? (
              <div className="text-center">
                <p className="text-sm font-medium">
                  {files.length === 1 ? files[0].name : `${files.length} files selected`}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Click or drop to add more ({guideMode ? '.vcf' : activeDef.accept || 'any format'})
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm font-medium">Drop files here or click to browse</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Accepted: <span className="font-medium text-foreground">{guideMode ? '.vcf' : activeDef.accept || 'Any supported file'}</span>
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">You can select multiple files</p>
              </>
            )}
            <input
              ref={fileRef}
              type="file"
              accept={guideMode ? '.vcf' : activeDef.accept}
              className="hidden"
              multiple
              onChange={onFileChange}
            />
          </div>
          {activeDef.captureCamera && (
            <Button variant="outline" size="sm" onClick={() => cameraRef.current?.click()}>
              <Camera className="mr-2 h-3.5 w-3.5" /> Take Photo
              <input
                ref={cameraRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={onFileChange}
              />
            </Button>
          )}
          {files.length > 0 && (
            <div className="mt-3 space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground">
                {files.length} file{files.length > 1 ? 's' : ''} selected
              </p>
              {files.map((f, i) => {
                const fmt = getFileFormatBadge(f.name)
                return (
                  <div key={`${f.name}-${i}`} className="flex items-center justify-between rounded-md border border-border bg-card px-3 py-1.5 text-sm">
                    <div className="flex items-center gap-2 min-w-0 mr-2">
                      <span className={`shrink-0 inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-medium border ${fmt.color}`}>
                        {fmt.label}
                      </span>
                      <span className="truncate text-xs">{f.name}</span>
                      <span className="shrink-0 text-[10px] text-muted-foreground">{formatFileSize(f.size)}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 shrink-0 text-muted-foreground hover:text-destructive"
                      onClick={(e) => { e.stopPropagation(); setFiles(prev => prev.filter((_, idx) => idx !== i)) }}
                    >
                      <X className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                )
              })}
            </div>
          )}
          {files.length > 0 && activeDef?.readAsBase64 && (
            <div className="rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30 px-3 py-2">
              <p className="text-xs text-blue-700 dark:text-blue-300">
                <strong>Tip:</strong> For best results, process up to 10 images at a time.
                Each image takes about 5-10 seconds. {files.length > 10 && (
                  <span className="text-amber-600 dark:text-amber-400 font-medium">
                    You have {files.length} files — this may take {Math.ceil(files.length * 8 / 60)} minutes.
                  </span>
                )}
              </p>
            </div>
          )}
        </div>
      )
    }

    if (activeDef.isTextInput) {
      return (
        <textarea
          className="min-h-[140px] w-full rounded-lg border border-border bg-card p-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          placeholder={activeDef.textPlaceholder}
          value={textInput}
          onChange={e => setTextInput(e.target.value)}
        />
      )
    }

    if (activeDef.isUrlInput) {
      return (
        <Input
          placeholder={activeDef.urlPlaceholder}
          value={urlInput}
          onChange={e => setUrlInput(e.target.value)}
        />
      )
    }

    return null
  }

  // ── Render Editable Cell ──────────────────────────────────

  const renderEditCell = (row: ReviewItem<T>, col: ColumnDef<T>, rowIdx: number) => {
    const val = row.data[col.key]

    if (col.type === 'select' && col.options) {
      return (
        <Select
          value={String(val ?? '')}
          onValueChange={(v: string | null) => updateCell(rowIdx, col.key, v ?? '')}
        >
          <SelectTrigger className="h-7 text-xs">
            <SelectValue placeholder={col.placeholder || 'Select'} />
          </SelectTrigger>
          <SelectContent>
            {col.options.map(o => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      )
    }

    return (
      <Input
        className="h-7 text-xs"
        type={col.type === 'number' || col.type === 'currency' ? 'number' : 'text'}
        value={String(val ?? '')}
        placeholder={col.placeholder}
        onChange={e => {
          const v = col.type === 'number' || col.type === 'currency'
            ? Number(e.target.value) || 0
            : e.target.value
          updateCell(rowIdx, col.key, v)
        }}
      />
    )
  }

  // ── Render ────────────────────────────────────────────────

  const Icon = config.icon

  return (
    <TooltipProvider>
      <Sheet open={open} onOpenChange={handleClose}>
        <SheetContent side="right" className="sm:max-w-2xl w-full flex flex-col overflow-hidden p-0">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="border-b px-6 pt-5 pb-2">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-primary" />
                  {config.title}
                </SheetTitle>
                <SheetDescription>{config.description}</SheetDescription>
              </SheetHeader>
              <StepIndicator current={step} />
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4">

              {/* ── Step 1: Source Selection ──────────────── */}
              {step === 1 && (
                <div className="space-y-4">
                  {config.features.showLimits && (
                    <p className="text-xs text-muted-foreground">{config.sessionLimitInfo}</p>
                  )}

                  {!selectedSource ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {sourceDefs.map(src => {
                        const SrcIcon = src.icon
                        return (
                          <button
                            key={src.id}
                            type="button"
                            className="flex items-start gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:border-primary/50 hover:bg-muted/50"
                            onClick={() => {
                              setSelectedSource(src.id)
                              setFiles([])
                              setTextInput('')
                              setUrlInput('')
                              setGuideMode(false)
                            }}
                          >
                            <SrcIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            <div className="min-w-0">
                              <p className="text-sm font-medium">{src.label}</p>
                              <p className="text-xs text-muted-foreground">{src.description}</p>
                              {src.limitDescription && (
                                <Badge variant="secondary" className="mt-1.5 text-[10px]">
                                  {src.limitDescription}
                                </Badge>
                              )}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <button
                        type="button"
                        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                        onClick={() => { setSelectedSource(null); setFiles([]); setGuideMode(false) }}
                      >
                        <ArrowLeft className="h-3.5 w-3.5" /> Change source
                      </button>

                      <div className="flex items-center gap-2">
                        {activeDef && <activeDef.icon className="h-4 w-4 text-primary" />}
                        <span className="text-sm font-medium">{activeDef?.label}</span>
                      </div>

                      {renderSourceInput()}

                      {config.features.templateDownload && config.endpoints.template && (
                        <Button variant="outline" size="sm" onClick={downloadTemplate}>
                          <Download className="mr-2 h-3.5 w-3.5" /> Download Template
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* ── Step 2: Processing ────────────────────── */}
              {step === 2 && (
                <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6">
                  {fileStatuses.length > 0 ? (
                    <div className="w-full max-w-md space-y-4">
                      <div className="text-center mb-4">
                        <h3 className="font-semibold text-foreground">
                          Processing {files.length} file{files.length > 1 ? 's' : ''}...
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {fileStatuses.filter(s => s.state === 'success').length} of {fileStatuses.length} complete
                        </p>
                        <Progress
                          value={(fileStatuses.filter(s => s.state === 'success' || s.state === 'failed').length / fileStatuses.length) * 100}
                          className="mt-2"
                        />
                      </div>
                      <div className="space-y-2 max-h-[300px] overflow-y-auto">
                        {fileStatuses.map((status, i) => (
                          <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2">
                            <div className="flex-shrink-0">
                              {status.state === 'pending' && <div className="h-4 w-4 rounded-full bg-muted" />}
                              {status.state === 'processing' && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
                              {status.state === 'retrying' && <Loader2 className="h-4 w-4 animate-spin text-amber-500" />}
                              {status.state === 'success' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                              {status.state === 'failed' && <XCircle className="h-4 w-4 text-destructive" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm truncate">{status.fileName}</p>
                              {status.state === 'success' && (
                                <p className="text-xs text-emerald-600">{status.itemsExtracted} items found</p>
                              )}
                              {status.state === 'failed' && (
                                <p className="text-xs text-destructive truncate">{status.error}</p>
                              )}
                              {status.state === 'retrying' && (
                                <p className="text-xs text-amber-600">Retrying (attempt {status.retryCount + 1})...</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      {batchComplete && fileStatuses.some(s => s.state === 'failed') && (
                        <div className="flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30 px-4 py-3">
                          <div>
                            <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
                              {fileStatuses.filter(s => s.state === 'failed').length} file{fileStatuses.filter(s => s.state === 'failed').length > 1 ? 's' : ''} failed
                            </p>
                            <p className="text-xs text-amber-600 dark:text-amber-400">You can retry or continue with successful results</p>
                          </div>
                          <Button size="sm" variant="outline" onClick={retryFailedFiles} disabled={processing}>
                            {processing ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Undo2 className="mr-1.5 h-3.5 w-3.5" />}
                            Retry Failed
                          </Button>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Original simple spinner for non-file sources */
                    <div className="text-center">
                      <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                      <p className="mt-3 text-sm text-muted-foreground">
                        {activeDef?.processingMessage || 'Processing...'}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* ── Step 3: Review & Edit ─────────────────── */}
              {step === 3 && (
                <div className="space-y-4">
                  {/* Summary bar */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span>{items.length} items</span>
                    <span>·</span>
                    <span>{selectedCount} selected</span>
                    {dupCount > 0 && <><span>·</span><span className="text-amber-600">{dupCount} duplicates</span></>
                    }
                    {warnCount > 0 && <><span>·</span><span className="text-amber-600">{warnCount} warnings</span></>
                    }
                    {items.filter(r => r.data.confidence < confidenceThreshold).length > 0 && <><span>·</span><span className="text-red-600">{items.filter(r => r.data.confidence < confidenceThreshold).length} below threshold (auto-excluded)</span></>
                    }
                  </div>

                  {/* Controls */}
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="flex items-center gap-2 text-xs">
                      <Checkbox
                        checked={items.length > 0 && items.every(r => r.selected)}
                        indeterminate={selectedCount > 0 && selectedCount < items.length}
                        onCheckedChange={toggleAll}
                      />
                      Select all
                    </label>

                    <Select
                      value={String(confidenceThreshold)}
                      onValueChange={(v) => setConfidenceThreshold(Number(v))}
                    >
                      <SelectTrigger className="h-7 w-44 text-xs">
                        <SelectValue placeholder="Min confidence" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">No minimum</SelectItem>
                        <SelectItem value="0.25">25% minimum</SelectItem>
                        <SelectItem value="0.5">50% minimum</SelectItem>
                        <SelectItem value="0.75">75% minimum</SelectItem>
                      </SelectContent>
                    </Select>

                    {config.features.updateExisting && dupCount > 0 && (
                      <label className="flex items-center gap-2 text-xs">
                        <Checkbox
                          checked={updateExisting}
                          onCheckedChange={(c) => setUpdateExisting(!!c)}
                        />
                        Update existing duplicates
                      </label>
                    )}

                    {config.features.tags && (
                      <Input
                        className="h-7 w-36 text-xs"
                        placeholder="Tag name (optional)"
                        value={tagName}
                        onChange={e => setTagName(e.target.value)}
                      />
                    )}

                    {config.features.itemTypeSelector && (
                      <Select
                        value={itemType ?? ''}
                        onValueChange={(v: string | null) => setItemType((v || undefined) as ItemType | undefined)}
                      >
                        <SelectTrigger className="h-7 w-36 text-xs">
                          <SelectValue placeholder="Item type" />
                        </SelectTrigger>
                        <SelectContent>
                          {getEnabledItemTypes('general').map(t => (
                            <SelectItem key={t} value={t}>{getItemTypeLabel(t, 'general')}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}

                    {selectedCount > 0 && (
                      <Button variant="ghost" size="sm" className="h-7 text-xs text-destructive" onClick={deleteSelected}>
                        <Trash2 className="mr-1 h-3 w-3" /> Delete Selected
                      </Button>
                    )}
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto rounded-lg border border-border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[36px]" />
                          <TableHead className="w-[32px]">Conf</TableHead>
                          {visibleColumns.map(col => (
                            <TableHead
                              key={col.key}
                              style={{ minWidth: col.minWidth, maxWidth: col.maxWidth }}
                            >
                              {col.label}
                            </TableHead>
                          ))}
                          <TableHead className="w-[72px]">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {items.map((row, idx) => (
                          <TableRow
                            key={row.originalIndex}
                            className={`${row.isDuplicate ? 'bg-amber-500/5' : ''} ${row.data.confidence < confidenceThreshold ? 'opacity-40' : ''}`}
                          >
                            <TableCell>
                              <Checkbox
                                checked={row.selected}
                                onCheckedChange={() => toggleOne(idx)}
                              />
                            </TableCell>
                            <TableCell>
                              <ConfidenceDot value={row.data.confidence} />
                            </TableCell>
                            {visibleColumns.map(col => (
                              <TableCell
                                key={col.key}
                                style={{ minWidth: col.minWidth, maxWidth: col.maxWidth }}
                                className="max-w-[200px] truncate"
                              >
                                <div className="flex items-center gap-1.5">
                                  {col.isPrimary && row.isDuplicate && (
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Badge variant="outline" className="shrink-0 text-[10px] text-amber-600 border-amber-300">
                                          <Copy className="mr-0.5 h-2.5 w-2.5" /> Dup
                                        </Badge>
                                      </TooltipTrigger>
                                      <TooltipContent>Duplicate found in existing data</TooltipContent>
                                    </Tooltip>
                                  )}
                                  {row.editing && col.editable
                                    ? renderEditCell(row, col, idx)
                                    : <span className="truncate text-xs">{formatCellValue(row.data[col.key], col, row.data)}</span>
                                  }
                                </div>
                                {col.isPrimary && row.data.warnings?.length > 0 && (
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <AlertTriangle className="inline ml-1 h-3 w-3 text-amber-500" />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      {row.data.warnings.join('; ')}
                                    </TooltipContent>
                                  </Tooltip>
                                )}
                              </TableCell>
                            ))}
                            <TableCell>
                              <div className="flex items-center gap-1">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6"
                                  onClick={() => toggleEdit(idx)}
                                >
                                  {row.editing
                                    ? <Save className="h-3 w-3" />
                                    : <Pencil className="h-3 w-3" />
                                  }
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 text-destructive"
                                  onClick={() => deleteRow(idx)}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              )}

              {/* ── Step 4: Results ───────────────────────── */}
              {step === 4 && (
                <div className="space-y-6 py-4">
                  {saving && (
                    <div className="space-y-3">
                      <Progress value={saveProgress} />
                      <p className="text-center text-sm text-muted-foreground">Importing…</p>
                    </div>
                  )}

                  {result && (
                    <>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-lg border border-border p-3 text-center">
                          <CheckCircle2 className="mx-auto mb-1 h-5 w-5 text-emerald-500" />
                          <p className="text-lg font-semibold">{result.imported}</p>
                          <p className="text-xs text-muted-foreground">Imported</p>
                        </div>
                        <div className="rounded-lg border border-border p-3 text-center">
                          <ArrowRight className="mx-auto mb-1 h-5 w-5 text-blue-500" />
                          <p className="text-lg font-semibold">{result.updated}</p>
                          <p className="text-xs text-muted-foreground">Updated</p>
                        </div>
                        <div className="rounded-lg border border-border p-3 text-center">
                          <Copy className="mx-auto mb-1 h-5 w-5 text-amber-500" />
                          <p className="text-lg font-semibold">{result.duplicates}</p>
                          <p className="text-xs text-muted-foreground">Duplicates</p>
                        </div>
                        <div className="rounded-lg border border-border p-3 text-center">
                          <XCircle className="mx-auto mb-1 h-5 w-5 text-red-500" />
                          <p className="text-lg font-semibold">{result.failed}</p>
                          <p className="text-xs text-muted-foreground">Failed</p>
                        </div>
                      </div>

                      {result.errors && result.errors.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-destructive">Errors</h4>
                          <div className="max-h-40 overflow-y-auto rounded-lg border border-destructive/20">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead className="text-xs">Row</TableHead>
                                  <TableHead className="text-xs">Identifier</TableHead>
                                  <TableHead className="text-xs">Reason</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {result.errors.map((err, i) => (
                                  <TableRow key={i}>
                                    <TableCell className="text-xs">{err.row || '—'}</TableCell>
                                    <TableCell className="text-xs">{err.identifier || '—'}</TableCell>
                                    <TableCell className="text-xs text-destructive">{err.reason}</TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t px-6 py-3 flex items-center justify-between gap-2">
              <div>
                {step === 1 && selectedSource && (
                  <Button variant="ghost" size="sm" onClick={() => { setSelectedSource(null); setFiles([]) }}>
                    <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Back
                  </Button>
                )}
                {step === 3 && (
                  <Button variant="ghost" size="sm" onClick={() => { setStep(1); setItems([]) }}>
                    <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Start Over
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-2">
                {step === 2 && batchComplete && fileStatuses.some(s => s.state === 'success') && !processing && (
                  <Button size="sm" onClick={continueWithPartialResults}>
                    Continue with {fileStatuses.filter(s => s.state === 'success').reduce((sum, s) => sum + s.itemsExtracted, 0)} items
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                )}
                {step === 1 && selectedSource && !activeDef?.isGuide && (
                  <Button size="sm" disabled={!canProceed || processing} onClick={processSource}>
                    Next <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                )}
                {step === 1 && selectedSource && guideMode && (
                  <Button size="sm" disabled={files.length === 0 || processing} onClick={() => {
                    setSelectedSource('vcf')
                    setTimeout(processSource, 0)
                  }}>
                    Upload & Process <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                )}
                {step === 3 && (
                  <Button size="sm" disabled={importableCount === 0 || saving} onClick={saveItems}>
                    Import {importableCount} items <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                )}
                {step === 4 && result && (
                  <div className="flex items-center gap-2">
                    {config.features.undo && config.endpoints.undo && (
                      <Button variant="outline" size="sm" onClick={handleUndo}>
                        <Undo2 className="mr-1.5 h-3.5 w-3.5" /> Undo
                      </Button>
                    )}
                    <Button size="sm" onClick={() => { onImported(); onOpenChange(false) }}>
                      Done <Check className="ml-1.5 h-3.5 w-3.5" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </TooltipProvider>
  )
}
