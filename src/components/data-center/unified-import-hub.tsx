"use client"

import { useState, useCallback } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { UnifiedImportWizard } from '@/components/import/UnifiedImportWizard'
import { contactImportConfig } from '@/components/import/contact-import-config'
import { productImportConfig } from '@/components/import/product-import-config'
import { inventoryImportConfig } from '@/components/import/inventory-import-config'
import type { BaseImportItem, ImportConfig } from '@/components/import/import-types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Users,
  Package,
  Layers,
  Warehouse,
  ArrowRight,
  Upload,
  CheckCircle2,
  Sparkles,
  Loader2,
  FileSearch,
  AlertTriangle,
  ArrowLeft,
} from 'lucide-react'
import type { ClassificationResult, DocumentClassification } from '@/lib/import/document-classifier'
import type { CrossEntityResult } from '@/lib/import/cross-entity-extractor'

type ImportMode =
  | 'choose'
  | 'smart-upload'
  | 'smart-classifying'
  | 'smart-mixed-review'
  | 'contacts'
  | 'products'
  | 'inventory'
  | 'both-contacts'
  | 'both-products'
  | 'done'

interface UnifiedImportHubProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onImported?: () => void
}

const importOptions = [
  {
    id: 'contacts' as const,
    title: 'Customer Contacts',
    description: 'Import names, phone numbers, emails, and customer details from spreadsheets, Google Sheets, or your phone',
    icon: Users,
    color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    hoverColor: 'hover:border-blue-500/50 hover:bg-blue-500/5',
    features: ['Excel & CSV files', 'Google Sheets', 'Phone contacts', 'WhatsApp export', 'Manual entry'],
  },
  {
    id: 'products' as const,
    title: 'Product Catalog',
    description: 'Import your products with pricing, images, inventory levels, and supplier information',
    icon: Package,
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    hoverColor: 'hover:border-emerald-500/50 hover:bg-emerald-500/5',
    features: ['CSV files', 'Product images', 'Pricing & inventory', 'Categories & tags'],
  },
  {
    id: 'inventory' as const,
    title: 'Inventory / Stock Levels',
    description: 'Import stock quantities per product and location from a CSV file to update your inventory',
    icon: Warehouse,
    color: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
    hoverColor: 'hover:border-orange-500/50 hover:bg-orange-500/5',
    features: ['CSV stock levels', 'Match by product/SKU', 'Per-location quantities', 'Reorder points'],
  },
  {
    id: 'both' as const,
    title: 'Both — Contacts & Products',
    description: 'Import your full business data in one go. We\'ll guide you through contacts first, then products',
    icon: Layers,
    color: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    hoverColor: 'hover:border-purple-500/50 hover:bg-purple-500/5',
    features: ['Complete data setup', 'Guided two-step flow', 'Best for new accounts'],
    recommended: true,
  },
]

function getConfigForMode(mode: ImportMode): ImportConfig<BaseImportItem> | null {
  switch (mode) {
    case 'contacts':
    case 'both-contacts':
      return contactImportConfig as unknown as ImportConfig<BaseImportItem>
    case 'products':
    case 'both-products':
      return productImportConfig as unknown as ImportConfig<BaseImportItem>
    case 'inventory':
      return inventoryImportConfig as unknown as ImportConfig<BaseImportItem>
    default:
      return null
  }
}

function classificationToMode(primary: DocumentClassification): ImportMode {
  switch (primary) {
    case 'contacts': return 'contacts'
    case 'products': return 'products'
    case 'inventory': return 'inventory'
    default: return 'choose'
  }
}

export function UnifiedImportHub({ open, onOpenChange, onImported }: UnifiedImportHubProps) {
  const [mode, setMode] = useState<ImportMode>('choose')
  const [contactsDone, setContactsDone] = useState(false)

  // Smart Import state
  const [smartFile, setSmartFile] = useState<File | null>(null)
  const [smartBase64, setSmartBase64] = useState<string>('')
  const [smartMime, setSmartMime] = useState<string>('')
  const [classifying, setClassifying] = useState(false)
  const [classification, setClassification] = useState<ClassificationResult | null>(null)
  const [classifyError, setClassifyError] = useState<string>('')
  const [crossEntityData, setCrossEntityData] = useState<CrossEntityResult | null>(null)
  const [crossEntityLoading, setCrossEntityLoading] = useState(false)

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setMode('choose')
      setContactsDone(false)
      setSmartFile(null)
      setSmartBase64('')
      setSmartMime('')
      setClassification(null)
      setClassifyError('')
      setCrossEntityData(null)
    }
    onOpenChange(isOpen)
  }

  const handleSelect = (option: 'contacts' | 'products' | 'inventory' | 'both') => {
    if (option === 'both') {
      setMode('both-contacts')
    } else {
      setMode(option)
    }
  }

  const handleWizardImported = () => {
    onImported?.()
    if (mode === 'both-contacts') {
      setContactsDone(true)
      setMode('both-products')
    } else if (mode === 'both-products') {
      setMode('done')
    } else {
      handleClose(false)
    }
  }

  const handleWizardClose = (isOpen: boolean) => {
    if (!isOpen) {
      if (mode === 'both-contacts') {
        setMode('choose')
      } else if (mode === 'both-products') {
        setMode('done')
      } else {
        handleClose(false)
      }
    }
  }

  // Smart Import: file upload handler
  const handleSmartFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setSmartFile(file)
    setClassifyError('')
    setClassification(null)

    // Read as base64
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      const base64 = result.split(',')[1] || ''
      setSmartBase64(base64)
      setSmartMime(file.type)
    }
    reader.readAsDataURL(file)
  }, [])

  // Smart Import: classify the uploaded file
  const handleClassify = useCallback(async () => {
    if (!smartBase64 || !smartMime) return
    setClassifying(true)
    setClassifyError('')
    setClassification(null)

    try {
      const res = await fetch('/api/import/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: smartBase64, mimeType: smartMime }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Classification failed')
      }
      const result: ClassificationResult = await res.json()
      setClassification(result)

      // If it's a simple type, route directly
      if (['contacts', 'products', 'inventory'].includes(result.primaryType) && result.secondaryTypes.length === 0) {
        setMode(classificationToMode(result.primaryType))
      }
      // If mixed (invoice/receipt), stay to show options
    } catch (err) {
      setClassifyError(err instanceof Error ? err.message : 'Classification failed')
    } finally {
      setClassifying(false)
    }
  }, [smartBase64, smartMime])

  // Smart Import: cross-entity extraction for mixed documents
  const handleCrossEntityExtract = useCallback(async () => {
    if (!smartBase64 || !smartMime) return
    setCrossEntityLoading(true)

    try {
      const res = await fetch('/api/import/cross-entity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: smartBase64, mimeType: smartMime }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Extraction failed')
      }
      const result: CrossEntityResult = await res.json()
      setCrossEntityData(result)
      setMode('smart-mixed-review')
    } catch (err) {
      setClassifyError(err instanceof Error ? err.message : 'Extraction failed')
    } finally {
      setCrossEntityLoading(false)
    }
  }, [smartBase64, smartMime])

  // ── Smart Upload Screen ───────────────────────────────────
  if (mode === 'smart-upload' || mode === 'smart-classifying') {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Smart Import
            </DialogTitle>
            <DialogDescription>
              Upload a file and AI will detect what type of data it contains.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            <button
              type="button"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
              onClick={() => { setMode('choose'); setSmartFile(null); setClassification(null); setClassifyError('') }}
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to options
            </button>

            {/* File upload */}
            <div className="border-2 border-dashed border-border rounded-xl p-6 text-center">
              <input
                type="file"
                accept="image/*,.pdf,.csv,.xlsx,.xls,.txt"
                onChange={handleSmartFileChange}
                className="hidden"
                id="smart-file-input"
              />
              <label htmlFor="smart-file-input" className="cursor-pointer">
                <FileSearch className="mx-auto h-10 w-10 text-muted-foreground mb-2" />
                <p className="text-sm font-medium">
                  {smartFile ? smartFile.name : 'Click to upload a file'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Images, PDFs, CSV, Excel — we&apos;ll figure out the rest
                </p>
              </label>
            </div>

            {smartFile && !classification && (
              <Button
                onClick={handleClassify}
                disabled={classifying || !smartBase64}
                className="w-full"
              >
                {classifying ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analysing document...</>
                ) : (
                  <><Sparkles className="mr-2 h-4 w-4" /> Analyse & Classify</>
                )}
              </Button>
            )}

            {classifyError && (
              <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3">
                <p className="text-sm text-destructive flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" /> {classifyError}
                </p>
              </div>
            )}

            {/* Classification result */}
            {classification && (
              <div className="space-y-3">
                <div className="rounded-lg border border-border bg-muted/30 px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium capitalize">
                        Detected: {classification.primaryType.replace('_', ' ')}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {classification.reasoning}
                      </p>
                    </div>
                    <Badge variant={classification.confidence > 0.7 ? 'default' : 'secondary'}>
                      {(classification.confidence * 100).toFixed(0)}% confident
                    </Badge>
                  </div>
                  {classification.secondaryTypes.length > 0 && (
                    <div className="flex gap-1.5 mt-2">
                      <span className="text-xs text-muted-foreground">Also contains:</span>
                      {classification.secondaryTypes.map(t => (
                        <Badge key={t} variant="outline" className="text-[10px] capitalize">{t}</Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions based on classification */}
                {['contacts', 'products', 'inventory'].includes(classification.primaryType) && classification.secondaryTypes.length === 0 ? (
                  <p className="text-xs text-muted-foreground text-center">Routing to {classification.primaryType} import...</p>
                ) : classification.primaryType === 'invoice' || classification.primaryType === 'receipt' || classification.secondaryTypes.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      This document contains multiple data types. You can:
                    </p>
                    <Button
                      onClick={handleCrossEntityExtract}
                      disabled={crossEntityLoading}
                      className="w-full"
                      variant="default"
                    >
                      {crossEntityLoading ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Extracting all data...</>
                      ) : (
                        <><Layers className="mr-2 h-4 w-4" /> Extract All Data Types</>
                      )}
                    </Button>
                    <div className="flex gap-2">
                      {(['contacts', 'products', 'inventory'] as const).map(type => {
                        const isRelevant = classification.primaryType === type ||
                          classification.secondaryTypes.includes(type)
                        if (!isRelevant) return null
                        return (
                          <Button
                            key={type}
                            variant="outline"
                            size="sm"
                            className="flex-1 capitalize"
                            onClick={() => setMode(classificationToMode(type))}
                          >
                            Extract {type} only
                          </Button>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-sm text-amber-600">Could not determine the data type. Please choose manually:</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => setMode('contacts')}>Contacts</Button>
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => setMode('products')}>Products</Button>
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => setMode('inventory')}>Inventory</Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  // ── Smart Mixed Review (Cross-Entity Results) ─────────────
  if (mode === 'smart-mixed-review' && crossEntityData) {
    const hasContacts = crossEntityData.contacts.length > 0
    const hasProducts = crossEntityData.products.length > 0
    const hasInventory = crossEntityData.inventory.length > 0
    const defaultTab = hasContacts ? 'contacts' : hasProducts ? 'products' : 'inventory'

    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-3xl max-h-[80vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-purple-500" />
              Extracted Data — {crossEntityData.documentType}
            </DialogTitle>
            <DialogDescription>
              We found multiple data types. Review each tab and import what you need.
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue={defaultTab} className="flex-1 overflow-hidden flex flex-col">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="contacts" disabled={!hasContacts}>
                <Users className="h-3.5 w-3.5 mr-1.5" />
                Contacts ({crossEntityData.contacts.length})
              </TabsTrigger>
              <TabsTrigger value="products" disabled={!hasProducts}>
                <Package className="h-3.5 w-3.5 mr-1.5" />
                Products ({crossEntityData.products.length})
              </TabsTrigger>
              <TabsTrigger value="inventory" disabled={!hasInventory}>
                <Warehouse className="h-3.5 w-3.5 mr-1.5" />
                Inventory ({crossEntityData.inventory.length})
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto mt-3">
              <TabsContent value="contacts" className="mt-0">
                {hasContacts ? (
                  <div className="space-y-2">
                    <div className="rounded-lg border overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead className="bg-muted/50">
                          <tr>
                            <th className="px-3 py-2 text-left font-medium">Name</th>
                            <th className="px-3 py-2 text-left font-medium">Phone</th>
                            <th className="px-3 py-2 text-left font-medium">Email</th>
                            <th className="px-3 py-2 text-left font-medium">Notes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {crossEntityData.contacts.map((c, i) => (
                            <tr key={i} className="hover:bg-muted/30">
                              <td className="px-3 py-1.5">{c.name}</td>
                              <td className="px-3 py-1.5">{c.phone}</td>
                              <td className="px-3 py-1.5">{c.email}</td>
                              <td className="px-3 py-1.5 text-muted-foreground">{c.notes}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <Button size="sm" onClick={() => setMode('contacts')}>
                      <ArrowRight className="mr-1.5 h-3.5 w-3.5" /> Import Contacts in Wizard
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground py-4 text-center">No contacts found.</p>
                )}
              </TabsContent>

              <TabsContent value="products" className="mt-0">
                {hasProducts ? (
                  <div className="space-y-2">
                    <div className="rounded-lg border overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead className="bg-muted/50">
                          <tr>
                            <th className="px-3 py-2 text-left font-medium">Product</th>
                            <th className="px-3 py-2 text-right font-medium">Price</th>
                            <th className="px-3 py-2 text-left font-medium">Category</th>
                            <th className="px-3 py-2 text-left font-medium">SKU</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {crossEntityData.products.map((p, i) => (
                            <tr key={i} className="hover:bg-muted/30">
                              <td className="px-3 py-1.5">{p.name}</td>
                              <td className="px-3 py-1.5 text-right">₦{p.price.toLocaleString()}</td>
                              <td className="px-3 py-1.5">{p.category || '—'}</td>
                              <td className="px-3 py-1.5 text-muted-foreground">{p.sku || '—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <Button size="sm" onClick={() => setMode('products')}>
                      <ArrowRight className="mr-1.5 h-3.5 w-3.5" /> Import Products in Wizard
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground py-4 text-center">No products found.</p>
                )}
              </TabsContent>

              <TabsContent value="inventory" className="mt-0">
                {hasInventory ? (
                  <div className="space-y-2">
                    <div className="rounded-lg border overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead className="bg-muted/50">
                          <tr>
                            <th className="px-3 py-2 text-left font-medium">Product</th>
                            <th className="px-3 py-2 text-left font-medium">Location</th>
                            <th className="px-3 py-2 text-right font-medium">Qty</th>
                            <th className="px-3 py-2 text-left font-medium">Notes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {crossEntityData.inventory.map((inv, i) => (
                            <tr key={i} className="hover:bg-muted/30">
                              <td className="px-3 py-1.5">{inv.product_identifier}</td>
                              <td className="px-3 py-1.5">{inv.location_name}</td>
                              <td className="px-3 py-1.5 text-right">{inv.quantity}</td>
                              <td className="px-3 py-1.5 text-muted-foreground">{inv.notes || '—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <Button size="sm" onClick={() => setMode('inventory')}>
                      <ArrowRight className="mr-1.5 h-3.5 w-3.5" /> Import Inventory in Wizard
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground py-4 text-center">No inventory data found.</p>
                )}
              </TabsContent>
            </div>
          </Tabs>

          {crossEntityData.warnings.length > 0 && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30 px-3 py-2 mt-2">
              {crossEntityData.warnings.map((w, i) => (
                <p key={i} className="text-xs text-amber-700 dark:text-amber-300">{w}</p>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    )
  }

  // ── Chooser dialog ────────────────────────────────────────
  if (mode === 'choose') {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Upload className="w-5 h-5 text-primary" />
              Import Your Business Data
            </DialogTitle>
            <DialogDescription>
              Choose what you&apos;d like to import. You can always come back to add more later.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-3 mt-2">
            {/* Smart Import card */}
            <button
              onClick={() => setMode('smart-upload')}
              className="relative flex items-start gap-4 p-4 rounded-xl border text-left transition-all duration-200 hover:border-amber-500/50 hover:bg-amber-500/5 bg-card border-border"
            >
              <span className="absolute -top-2 right-3 flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-amber-500 text-white rounded-full">
                <Sparkles className="w-3 h-3" />
                AI-Powered
              </span>
              <div className="p-3 rounded-lg border text-amber-500 bg-amber-500/10 border-amber-500/20 flex-shrink-0">
                <FileSearch className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground">Smart Import</h3>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Upload any document and AI will detect what data it contains — contacts, products, inventory, or all three
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {['Auto-detect data type', 'Invoices & receipts', 'Mixed documents'].map(f => (
                    <span key={f} className="inline-flex items-center px-2 py-0.5 text-[11px] rounded-md bg-muted text-muted-foreground">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1" />
            </button>

            {/* Existing import options */}
            {importOptions.map(option => {
              const Icon = option.icon
              return (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  className={`relative flex items-start gap-4 p-4 rounded-xl border text-left transition-all duration-200 ${option.hoverColor} bg-card border-border`}
                >
                  {option.recommended && (
                    <span className="absolute -top-2 right-3 flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-purple-500 text-white rounded-full">
                      <Sparkles className="w-3 h-3" />
                      Recommended
                    </span>
                  )}

                  <div className={`p-3 rounded-lg border ${option.color} flex-shrink-0`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{option.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">{option.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {option.features.map(f => (
                        <span key={f} className="inline-flex items-center px-2 py-0.5 text-[11px] rounded-md bg-muted text-muted-foreground">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1" />
                </button>
              )
            })}
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  // ── Completion screen for "both" mode ─────────────────────
  if (mode === 'done') {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md text-center">
          <div className="py-6">
            <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">All Data Imported!</h2>
            <p className="text-muted-foreground mb-6">
              Your contacts and products have been imported successfully. You&apos;re ready to start engaging your customers.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => handleClose(false)}
                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-primary-foreground rounded-lg text-sm font-medium transition-colors"
              >
                Go to Data Center
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  // ── Render the unified wizard for any active import mode ──
  const config = getConfigForMode(mode)
  if (config) {
    return (
      <UnifiedImportWizard
        open={true}
        onOpenChange={handleWizardClose}
        onImported={handleWizardImported}
        config={config}
      />
    )
  }

  return null
}
