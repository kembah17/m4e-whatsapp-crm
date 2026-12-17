"use client"

import { useCallback, useEffect, useState } from 'react'
import { History, ChevronLeft, ChevronRight, Package, Users, Warehouse } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface ImportHistoryRow {
  id: string
  account_id: string
  entity_type: string | null
  source_type: string | null
  source: string | null
  items_imported: number | null
  items_updated: number | null
  items_failed: number | null
  items_duplicate: number | null
  imported: number | null
  duplicates: number | null
  failed: number | null
  import_tag: string | null
  status: string | null
  metadata: Record<string, unknown> | null
  created_at: string
}

const ENTITY_BADGES: Record<string, { label: string; color: string; icon: typeof Users }> = {
  contacts: { label: 'Contacts', color: 'bg-blue-500/10 text-blue-500 border-blue-500/30', icon: Users },
  products: { label: 'Products', color: 'bg-purple-500/10 text-purple-500 border-purple-500/30', icon: Package },
  inventory: { label: 'Inventory', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30', icon: Warehouse },
}

export default function ImportHistoryPage() {
  const [sessions, setSessions] = useState<ImportHistoryRow[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [entityFilter, setEntityFilter] = useState<string>('all')
  const limit = 20

  const fetchSessions = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: String(page), limit: String(limit) })
      if (entityFilter !== 'all') params.set('entity_type', entityFilter)

      const res = await fetch(`/api/imports/history?${params}`)
      if (!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()
      setSessions(data.sessions)
      setTotal(data.total)
    } catch (err) {
      console.error('[import-history] fetch failed:', err)
    } finally {
      setLoading(false)
    }
  }, [page, entityFilter])

  useEffect(() => {
    fetchSessions()
  }, [fetchSessions])

  const totalPages = Math.ceil(total / limit)

  const getImported = (s: ImportHistoryRow) => s.items_imported ?? s.imported ?? 0
  const getUpdated = (s: ImportHistoryRow) => s.items_updated ?? (s.metadata as Record<string, unknown>)?.updated as number ?? 0
  const getFailed = (s: ImportHistoryRow) => s.items_failed ?? s.failed ?? 0
  const getDuplicates = (s: ImportHistoryRow) => s.items_duplicate ?? s.duplicates ?? 0
  const getSource = (s: ImportHistoryRow) => s.source_type ?? s.source ?? '—'
  const getEntity = (s: ImportHistoryRow) => s.entity_type ?? 'contacts'

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <History className="h-6 w-6" /> Import History
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View past import sessions across contacts, products, and inventory.
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <Select value={entityFilter} onValueChange={(v) => { setEntityFilter(v); setPage(1) }}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Entity type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="contacts">Contacts</SelectItem>
            <SelectItem value="products">Products</SelectItem>
            <SelectItem value="inventory">Inventory</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="py-3 px-4 text-left font-medium text-muted-foreground">Date</th>
              <th className="py-3 px-4 text-left font-medium text-muted-foreground">Type</th>
              <th className="py-3 px-4 text-left font-medium text-muted-foreground">Source</th>
              <th className="py-3 px-4 text-center font-medium text-muted-foreground">Imported</th>
              <th className="py-3 px-4 text-center font-medium text-muted-foreground">Updated</th>
              <th className="py-3 px-4 text-center font-medium text-muted-foreground">Duplicates</th>
              <th className="py-3 px-4 text-center font-medium text-muted-foreground">Failed</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-border/50">
                  {Array.from({ length: 7 }).map((_, j) => (
                    <td key={j} className="py-3 px-4">
                      <div className="h-4 w-16 animate-pulse rounded bg-muted" />
                    </td>
                  ))}
                </tr>
              ))
            ) : sessions.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-muted-foreground">
                  <History className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  No import sessions found.
                </td>
              </tr>
            ) : (
              sessions.map((session) => {
                const entity = getEntity(session)
                const badge = ENTITY_BADGES[entity] || ENTITY_BADGES.contacts

                return (
                  <tr key={session.id} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="py-3 px-4 text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(session.created_at).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className={badge.color}>
                        {badge.label}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="secondary" className="text-xs">
                        {getSource(session)}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-emerald-600 font-medium">{getImported(session)}</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-blue-600 font-medium">{getUpdated(session)}</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-amber-600 font-medium">{getDuplicates(session)}</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-red-600 font-medium">{getFailed(session)}</span>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm">{page} / {totalPages}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
