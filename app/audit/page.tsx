"use client"

import { useState, useCallback, useRef } from "react"
import Link from "next/link"

// ============================================================================
// TYPES
// ============================================================================
interface LeakageInputs {
  // Type 1: Response Leakage
  monthlyMessages: number
  missRate: number
  avgOrderValue1: number
  conversionRate: number
  // Type 2: Knowledge Leakage
  staffCount: number
  turnoverRate: number
  totalManagedCustomers: number
  totalCustomerSpend: number
  lossPercentage: number
  // Type 3: Follow-Up Leakage
  monthlyWarmLeads: number
  avgOrderValue3: number
  followUpConversion: number
  // Type 4: Data Leakage
  monthlyConversations: number
  insightRate: number
  insightValue: number
  // Type 5: Dormant Customer Leakage
  totalCustomers: number
  dormantPercent: number
  avgOrderValue5: number
  monthlyPurchaseFrequency: number
  // Type 6: Payment Leakage
  monthlyPromises: number
  avgTransactionValue: number
  nonCompletionRate: number
  // Type 7: Intelligence Leakage
  monthlyRevenue: number
  competitorComparisonRate: number
  switchingRiskRate: number
}

interface LeadInfo {
  name: string
  email: string
  phone: string
  businessName: string
  industry: string
}

interface LeakageResult {
  label: string
  monthly: number
  annual: number
}

// ============================================================================
// CONSTANTS
// ============================================================================
const REACTIVATION_RATE = 0.15

const INDUSTRY_PRESETS: Record<string, Partial<LeakageInputs>> = {
  retail: {
    monthlyMessages: 1200, missRate: 30, avgOrderValue1: 15000, conversionRate: 25,
    staffCount: 3, turnoverRate: 25, totalManagedCustomers: 600, totalCustomerSpend: 60000, lossPercentage: 30,
    monthlyWarmLeads: 65, avgOrderValue3: 15000, followUpConversion: 20,
    monthlyConversations: 1200, insightRate: 15, insightValue: 5000,
    totalCustomers: 500, dormantPercent: 45, avgOrderValue5: 15000, monthlyPurchaseFrequency: 0.33,
    monthlyPromises: 43, avgTransactionValue: 15000, nonCompletionRate: 25,
    monthlyRevenue: 3000000, competitorComparisonRate: 20, switchingRiskRate: 10,
  },
  restaurant: {
    monthlyMessages: 1800, missRate: 35, avgOrderValue1: 5000, conversionRate: 30,
    staffCount: 4, turnoverRate: 40, totalManagedCustomers: 600, totalCustomerSpend: 30000, lossPercentage: 35,
    monthlyWarmLeads: 86, avgOrderValue3: 5000, followUpConversion: 25,
    monthlyConversations: 1800, insightRate: 20, insightValue: 3000,
    totalCustomers: 800, dormantPercent: 55, avgOrderValue5: 5000, monthlyPurchaseFrequency: 1,
    monthlyPromises: 65, avgTransactionValue: 5000, nonCompletionRate: 20,
    monthlyRevenue: 5000000, competitorComparisonRate: 25, switchingRiskRate: 15,
  },
  "real-estate": {
    monthlyMessages: 600, missRate: 25, avgOrderValue1: 500000, conversionRate: 10,
    staffCount: 5, turnoverRate: 20, totalManagedCustomers: 250, totalCustomerSpend: 2000000, lossPercentage: 40,
    monthlyWarmLeads: 34, avgOrderValue3: 500000, followUpConversion: 15,
    monthlyConversations: 600, insightRate: 25, insightValue: 50000,
    totalCustomers: 200, dormantPercent: 70, avgOrderValue5: 500000, monthlyPurchaseFrequency: 0.08,
    monthlyPromises: 22, avgTransactionValue: 500000, nonCompletionRate: 35,
    monthlyRevenue: 10000000, competitorComparisonRate: 30, switchingRiskRate: 15,
  },
  healthcare: {
    monthlyMessages: 1050, missRate: 20, avgOrderValue1: 25000, conversionRate: 30,
    staffCount: 3, turnoverRate: 15, totalManagedCustomers: 900, totalCustomerSpend: 100000, lossPercentage: 25,
    monthlyWarmLeads: 52, avgOrderValue3: 25000, followUpConversion: 20,
    monthlyConversations: 1050, insightRate: 20, insightValue: 10000,
    totalCustomers: 600, dormantPercent: 40, avgOrderValue5: 25000, monthlyPurchaseFrequency: 0.25,
    monthlyPromises: 34, avgTransactionValue: 25000, nonCompletionRate: 20,
    monthlyRevenue: 5000000, competitorComparisonRate: 15, switchingRiskRate: 8,
  },
  professional: {
    monthlyMessages: 450, missRate: 20, avgOrderValue1: 150000, conversionRate: 20,
    staffCount: 4, turnoverRate: 20, totalManagedCustomers: 320, totalCustomerSpend: 500000, lossPercentage: 35,
    monthlyWarmLeads: 26, avgOrderValue3: 150000, followUpConversion: 15,
    monthlyConversations: 450, insightRate: 30, insightValue: 25000,
    totalCustomers: 300, dormantPercent: 50, avgOrderValue5: 150000, monthlyPurchaseFrequency: 0.17,
    monthlyPromises: 17, avgTransactionValue: 150000, nonCompletionRate: 30,
    monthlyRevenue: 8000000, competitorComparisonRate: 25, switchingRiskRate: 12,
  },
  education: {
    monthlyMessages: 900, missRate: 25, avgOrderValue1: 200000, conversionRate: 15,
    staffCount: 3, turnoverRate: 15, totalManagedCustomers: 300, totalCustomerSpend: 600000, lossPercentage: 20,
    monthlyWarmLeads: 43, avgOrderValue3: 200000, followUpConversion: 15,
    monthlyConversations: 900, insightRate: 15, insightValue: 15000,
    totalCustomers: 400, dormantPercent: 35, avgOrderValue5: 200000, monthlyPurchaseFrequency: 0.17,
    monthlyPromises: 26, avgTransactionValue: 200000, nonCompletionRate: 25,
    monthlyRevenue: 6000000, competitorComparisonRate: 20, switchingRiskRate: 10,
  },
  agriculture: {
    monthlyMessages: 750, missRate: 35, avgOrderValue1: 50000, conversionRate: 20,
    staffCount: 2, turnoverRate: 30, totalManagedCustomers: 300, totalCustomerSpend: 200000, lossPercentage: 30,
    monthlyWarmLeads: 34, avgOrderValue3: 50000, followUpConversion: 20,
    monthlyConversations: 750, insightRate: 15, insightValue: 8000,
    totalCustomers: 350, dormantPercent: 40, avgOrderValue5: 50000, monthlyPurchaseFrequency: 0.5,
    monthlyPromises: 34, avgTransactionValue: 50000, nonCompletionRate: 30,
    monthlyRevenue: 4000000, competitorComparisonRate: 15, switchingRiskRate: 10,
  },
  manufacturing: {
    monthlyMessages: 600, missRate: 25, avgOrderValue1: 250000, conversionRate: 15,
    staffCount: 4, turnoverRate: 20, totalManagedCustomers: 240, totalCustomerSpend: 1000000, lossPercentage: 35,
    monthlyWarmLeads: 22, avgOrderValue3: 250000, followUpConversion: 15,
    monthlyConversations: 600, insightRate: 25, insightValue: 30000,
    totalCustomers: 250, dormantPercent: 45, avgOrderValue5: 250000, monthlyPurchaseFrequency: 0.25,
    monthlyPromises: 17, avgTransactionValue: 250000, nonCompletionRate: 30,
    monthlyRevenue: 12000000, competitorComparisonRate: 20, switchingRiskRate: 12,
  },
  hospitality: {
    monthlyMessages: 1500, missRate: 30, avgOrderValue1: 35000, conversionRate: 25,
    staffCount: 5, turnoverRate: 35, totalManagedCustomers: 600, totalCustomerSpend: 80000, lossPercentage: 30,
    monthlyWarmLeads: 77, avgOrderValue3: 35000, followUpConversion: 20,
    monthlyConversations: 1500, insightRate: 20, insightValue: 5000,
    totalCustomers: 600, dormantPercent: 50, avgOrderValue5: 35000, monthlyPurchaseFrequency: 0.33,
    monthlyPromises: 52, avgTransactionValue: 35000, nonCompletionRate: 25,
    monthlyRevenue: 6000000, competitorComparisonRate: 25, switchingRiskRate: 15,
  },
}

const DEFAULT_INPUTS: LeakageInputs = {
  monthlyMessages: 900, missRate: 30, avgOrderValue1: 25000, conversionRate: 20,
  staffCount: 3, turnoverRate: 25, totalManagedCustomers: 450, totalCustomerSpend: 100000, lossPercentage: 30,
  monthlyWarmLeads: 43, avgOrderValue3: 25000, followUpConversion: 20,
  monthlyConversations: 900, insightRate: 20, insightValue: 10000,
  totalCustomers: 500, dormantPercent: 45, avgOrderValue5: 25000, monthlyPurchaseFrequency: 0.33,
  monthlyPromises: 34, avgTransactionValue: 25000, nonCompletionRate: 25,
  monthlyRevenue: 5000000, competitorComparisonRate: 20, switchingRiskRate: 10,
}

const LEAKAGE_TYPES = [
  {
    id: 1,
    title: "Response Leakage",
    subtitle: "Messages that go unanswered or answered too late",
    icon: "⏱",
    description: "When a customer sends an inquiry and your team takes hours to respond, that customer has likely already bought from whoever replied first.",
    fields: [
      { key: "monthlyMessages", label: "How many WhatsApp messages does your business get in a month?", type: "number" as const, suffix: "messages", help: "Count all incoming customer messages across all your WhatsApp lines for a typical month." },
      { key: "missRate", label: "Out of 100 messages, how many do you miss or reply late?", type: "percent" as const, help: "Think about messages that go unanswered for hours, or ones your team never sees at all." },
      { key: "avgOrderValue1", label: "How much does a typical customer spend per order?", type: "naira" as const, help: "Your average sale amount — what a customer typically pays when they buy from you." },
      { key: "conversionRate", label: "Out of 100 quick replies, how many turn into a sale?", type: "percent" as const, help: "When your team replies fast, what percentage of those conversations end with the customer buying?" },
    ],
  },
  {
    id: 2,
    title: "Knowledge Leakage",
    subtitle: "Customer relationships that walk out the door",
    icon: "🧠",
    description: "When staff handle customers on personal WhatsApp, every relationship lives on their phone. When they leave, those relationships leave with them.",
    fields: [
      { key: "staffCount", label: "How many of your staff use WhatsApp to talk to customers?", type: "number" as const, suffix: "staff", help: "Count everyone who chats with customers on WhatsApp — sales, support, delivery, anyone." },
      { key: "turnoverRate", label: "Out of your WhatsApp staff, what percentage leave in a typical year?", type: "percent" as const, help: "Think about the last 12 months — how many of these staff resigned, were let go, or moved on?" },
      { key: "totalManagedCustomers", label: "How many customers do your staff manage on WhatsApp in total?", type: "number" as const, suffix: "customers", help: "The total number of customer relationships your team handles through WhatsApp across all staff." },
      { key: "totalCustomerSpend", label: "Over their whole relationship with you, how much does one customer spend in total?", type: "naira" as const, help: "Add up everything a typical customer pays you from their first purchase to their last. If unsure, multiply your average order by how many times they buy." },
      { key: "lossPercentage", label: "When a staff member leaves, out of 100 of their customers, how many stop buying from you?", type: "percent" as const, help: "After a staff member leaves, how many of their customers do you never hear from again?" },
    ],
  },
  {
    id: 3,
    title: "Follow-Up Leakage",
    subtitle: "Interested customers who slip through the cracks",
    icon: "🔄",
    description: "A customer says \"Let me think about it.\" Without systematic follow-up, these warm leads go cold and buy elsewhere.",
    fields: [
      { key: "monthlyWarmLeads", label: "How many times per month does a customer say \"Let me think about it\" or \"I’ll get back to you\"?", type: "number" as const, suffix: "leads/month", help: "Count all the almost-sales — customers who showed interest but didn’t commit on the spot." },
      { key: "avgOrderValue3", label: "How much does a typical customer spend per order?", type: "naira" as const, help: "Your average sale amount — what a customer typically pays when they buy from you." },
      { key: "followUpConversion", label: "Out of 100 \"thinking about it\" customers, how many would buy if you followed up?", type: "percent" as const, help: "If you sent a friendly reminder or follow-up message, how many of these would actually complete the purchase?" },
    ],
  },
  {
    id: 4,
    title: "Data Leakage",
    subtitle: "Business intelligence you generate but never capture",
    icon: "📊",
    description: "Every WhatsApp conversation contains valuable data about what customers want. Without a system to capture it, you make decisions based on gut feeling.",
    fields: [
      { key: "monthlyConversations", label: "How many WhatsApp conversations does your business have in a month?", type: "number" as const, suffix: "conversations", help: "Total customer chats across all your WhatsApp lines in a typical month." },
      { key: "insightRate", label: "Out of 100 conversations, how many contain useful information you could act on?", type: "percent" as const, help: "Think about chats where customers mention what they want, complain about something, or ask for products you don’t stock yet." },
      { key: "insightValue", label: "If you acted on that useful information, how much could each one be worth?", type: "naira" as const, help: "For example, if a customer tells you they want a product you don’t carry — how much could stocking it earn you?" },
    ],
  },
  {
    id: 5,
    title: "Dormant Customer Leakage",
    subtitle: "Existing customers who have stopped buying",
    icon: "💤",
    description: "Your most valuable asset is your existing customer database. Most Nigerian businesses have never systematically contacted customers who stopped buying.",
    fields: [
      { key: "totalCustomers", label: "How many customers have ever bought from you?", type: "number" as const, suffix: "customers", help: "Your total customer count — everyone who has ever made a purchase, whether recently or long ago." },
      { key: "dormantPercent", label: "Out of 100 past customers, how many have not bought anything in 6 months or more?", type: "percent" as const, help: "Think about customers who used to buy but have gone quiet. What percentage of your total customers is that?" },
      { key: "avgOrderValue5", label: "How much does a typical customer spend per order?", type: "naira" as const, help: "Your average sale amount — what a customer typically pays when they buy from you." },
      { key: "monthlyPurchaseFrequency", label: "How many times does a typical active customer buy from you per month?", type: "number" as const, suffix: "times/month", help: "If they buy once a week, that’s about 4. If they buy once every 3 months, that’s about 0.33. Just estimate." },
    ],
  },
  {
    id: 6,
    title: "Payment Leakage",
    subtitle: "\"I’ll transfer later\" and other revenue that disappears",
    icon: "💸",
    description: "In Nigeria’s cash-and-transfer economy, the gap between \"I want to buy\" and \"I have paid\" is where significant revenue disappears.",
    fields: [
      { key: "monthlyPromises", label: "How many times per month does a customer say \"I’ll transfer later\" but doesn’t pay?", type: "number" as const, suffix: "promises/month", help: "Count all the times a customer commits to paying but you end up chasing them or they never pay." },
      { key: "avgTransactionValue", label: "What is the typical amount for these unpaid promises?", type: "naira" as const, help: "The average amount customers promise to transfer but don’t follow through on." },
      { key: "nonCompletionRate", label: "Out of 100 \"I’ll transfer later\" promises, how many never actually pay?", type: "percent" as const, help: "What percentage of these payment promises end up as lost sales?" },
    ],
  },
  {
    id: 7,
    title: "Intelligence Leakage",
    subtitle: "Competitive and market intelligence you are missing",
    icon: "🔍",
    description: "Your WhatsApp conversations contain competitor intelligence that most businesses never extract. When customers mention competitors, that information has strategic value.",
    fields: [
      { key: "monthlyRevenue", label: "What is your approximate monthly revenue?", type: "naira" as const, help: "A rough estimate of how much your business brings in each month. It doesn’t need to be exact." },
      { key: "competitorComparisonRate", label: "Out of 100 customers, how many mention or compare you with a competitor?", type: "percent" as const, help: "Think about how often customers say things like \"Brand X charges less\" or \"I saw this at another shop.\"" },
      { key: "switchingRiskRate", label: "Out of those comparing, how many might actually switch to a competitor?", type: "percent" as const, help: "Of the customers who mention competitors, what percentage do you think could actually leave you for them?" },
    ],
  },
]

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

function calculateLeakages(inputs: LeakageInputs): LeakageResult[] {
  // Type 1: Response Leakage (all inputs are monthly)
  const response_monthly = inputs.monthlyMessages * (inputs.missRate / 100) * inputs.avgOrderValue1 * (inputs.conversionRate / 100)

  // Type 2: Knowledge Leakage (turnoverRate is annual %, output is monthly)
  const customersPerStaff = inputs.totalManagedCustomers / Math.max(inputs.staffCount, 1)
  const knowledge_annual = inputs.staffCount * (inputs.turnoverRate / 100) * customersPerStaff * inputs.totalCustomerSpend * (inputs.lossPercentage / 100)
  const knowledge_monthly = knowledge_annual / 12

  // Type 3: Follow-Up Leakage (monthly inputs)
  const followup_monthly = inputs.monthlyWarmLeads * inputs.avgOrderValue3 * (inputs.followUpConversion / 100)

  // Type 4: Data Leakage (monthly inputs)
  const data_monthly = inputs.monthlyConversations * (inputs.insightRate / 100) * inputs.insightValue

  // Type 5: Dormant Customer Leakage (monthly purchase frequency)
  const dormant_monthly = inputs.totalCustomers * (inputs.dormantPercent / 100) * inputs.avgOrderValue5 * inputs.monthlyPurchaseFrequency * REACTIVATION_RATE

  // Type 6: Payment Leakage (monthly inputs)
  const payment_monthly = inputs.monthlyPromises * inputs.avgTransactionValue * (inputs.nonCompletionRate / 100)

  // Type 7: Intelligence Leakage (already monthly)
  const intelligence_monthly = inputs.monthlyRevenue * (inputs.competitorComparisonRate / 100) * (inputs.switchingRiskRate / 100)

  return [
    { label: "Response Leakage", monthly: Math.round(response_monthly), annual: Math.round(response_monthly * 12) },
    { label: "Knowledge Leakage", monthly: Math.round(knowledge_monthly), annual: Math.round(knowledge_annual) },
    { label: "Follow-Up Leakage", monthly: Math.round(followup_monthly), annual: Math.round(followup_monthly * 12) },
    { label: "Data Leakage", monthly: Math.round(data_monthly), annual: Math.round(data_monthly * 12) },
    { label: "Dormant Customer Leakage", monthly: Math.round(dormant_monthly), annual: Math.round(dormant_monthly * 12) },
    { label: "Payment Leakage", monthly: Math.round(payment_monthly), annual: Math.round(payment_monthly * 12) },
    { label: "Intelligence Leakage", monthly: Math.round(intelligence_monthly), annual: Math.round(intelligence_monthly * 12) },
  ]
}

function getSeverityScore(results: LeakageResult[], inputs: LeakageInputs): number {
  const totalAnnual = results.reduce((sum, r) => sum + r.annual, 0)
  const estimatedAnnualRevenue = inputs.monthlyRevenue * 12
  if (estimatedAnnualRevenue <= 0) return 0
  const ratio = totalAnnual / estimatedAnnualRevenue
  return Math.min(100, Math.round(ratio * 100))
}

function getSeverityLabel(score: number): { label: string; color: string; bg: string } {
  if (score <= 25) return { label: "Low", color: "text-green-600", bg: "bg-green-50 border-green-200" }
  if (score <= 50) return { label: "Moderate", color: "text-yellow-600", bg: "bg-yellow-50 border-yellow-200" }
  if (score <= 75) return { label: "High", color: "text-orange-600", bg: "bg-orange-50 border-orange-200" }
  return { label: "Critical", color: "text-red-600", bg: "bg-red-50 border-red-200" }
}

function getSeverityDescription(score: number): string {
  if (score <= 25) return "Your WhatsApp operations are relatively well-managed"
  if (score <= 50) return "Significant revenue is slipping through gaps"
  if (score <= 75) return "Your WhatsApp is actively costing you money"
  return "Urgent action required to stop the bleeding"
}

// ============================================================================
// COMPONENT
// ============================================================================
export default function AuditPage() {
  const [step, setStep] = useState(0) // 0=intro, 1-7=leakage types, 8=lead capture, 9=results
  const [inputs, setInputs] = useState<LeakageInputs>({ ...DEFAULT_INPUTS })
  const [selectedIndustry, setSelectedIndustry] = useState<string>("")
  const [leadInfo, setLeadInfo] = useState<LeadInfo>({ name: "", email: "", phone: "", businessName: "", industry: "" })
  const [results, setResults] = useState<LeakageResult[] | null>(null)
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false)
  const [leadErrors, setLeadErrors] = useState<Record<string, string>>({})
  const resultsRef = useRef<HTMLDivElement>(null)

  const handleIndustrySelect = (industry: string) => {
    setSelectedIndustry(industry)
    const preset = INDUSTRY_PRESETS[industry]
    if (preset) {
      setInputs((prev) => ({ ...prev, ...preset }))
      setLeadInfo((prev) => ({ ...prev, industry: industry.charAt(0).toUpperCase() + industry.slice(1).replace("-", " ") }))
    }
  }

  const handleInputChange = (key: string, value: string) => {
    const numValue = parseFloat(value) || 0
    setInputs((prev) => ({ ...prev, [key]: numValue }))
  }

  const handleLeadChange = (key: keyof LeadInfo, value: string) => {
    setLeadInfo((prev) => ({ ...prev, [key]: value }))
    if (leadErrors[key]) {
      setLeadErrors((prev) => { const n = { ...prev }; delete n[key]; return n })
    }
  }

  const validateLead = (): boolean => {
    const errors: Record<string, string> = {}
    if (!leadInfo.name.trim()) errors.name = "Please enter your name"
    if (!leadInfo.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadInfo.email)) errors.email = "Please enter a valid email"
    if (!leadInfo.phone.trim()) errors.phone = "Please enter your phone number"
    if (!leadInfo.businessName.trim()) errors.businessName = "Please enter your business name"
    if (!leadInfo.industry.trim()) errors.industry = "Please select or enter your industry"
    setLeadErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmitLead = () => {
    if (!validateLead()) return
    const calculated = calculateLeakages(inputs)
    setResults(calculated)
    setStep(9)
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth" }), 100)
  }

  const handleDownloadPdf = useCallback(async () => {
    if (!results) return
    setIsGeneratingPdf(true)
    try {
      const response = await fetch("/api/audit-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs, leadInfo, results }),
      })
      if (!response.ok) throw new Error("PDF generation failed")
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `WhatsApp-Leakage-Audit-${leadInfo.businessName.replace(/\s+/g, "-")}.pdf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      // Send lead to Brevo for post-audit nurture sequence
      try {
        const totalAnnual = results.reduce((sum, r) => sum + r.annual, 0)
        const sorted = [...results].sort((a, b) => b.annual - a.annual)
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: leadInfo.name,
            email: leadInfo.email,
            phone: leadInfo.phone,
            company: leadInfo.businessName,
            budget: '',
            message: `Completed WhatsApp Leakage Audit. Total annual leakage: ₦${totalAnnual.toLocaleString()}. Top leakage: ${sorted[0]?.label || 'N/A'}. Industry: ${leadInfo.industry}.`,
          }),
        })
      } catch (e) {
        console.error('Failed to send lead to Brevo:', e)
      }
    } catch (err) {
      console.error("PDF download error:", err)
      alert("There was an error generating your PDF. Please try again.")
    } finally {
      setIsGeneratingPdf(false)
    }
  }, [results, inputs, leadInfo])

  const totalSteps = 9 // intro(0) + 7 leakage + lead capture(8)
  const progressPercent = step === 0 ? 0 : step === 9 ? 100 : Math.round((step / totalSteps) * 100)

  // ============================================================================
  // RENDER HELPERS
  // ============================================================================
  const renderField = (field: { key: string; label: string; type: "number" | "percent" | "naira"; suffix?: string; help: string }) => {
    const value = inputs[field.key as keyof LeakageInputs]
    return (
      <div key={field.key} className="space-y-2">
        <label className="block text-sm font-semibold text-neutral-700">{field.label}</label>
        <div className="relative">
          {field.type === "naira" && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 font-medium">{"₦"}</span>
          )}
          {field.type === "percent" ? (
            <div>
              <input
                type="range"
                value={value}
                onChange={(e) => handleInputChange(field.key, e.target.value)}
                className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                min={0}
                max={100}
                step={1}
              />
              <div className="flex justify-between mt-1">
                <span className="text-xs text-neutral-500">0%</span>
                <span className="text-lg font-bold text-primary-600">{value}%</span>
                <span className="text-xs text-neutral-500">100%</span>
              </div>
            </div>
          ) : (
            <input
              type="number"
              value={value}
              onChange={(e) => handleInputChange(field.key, e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-800 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all ${field.type === "naira" ? "pl-10" : ""}`}
              min={0}
              step={field.type === "naira" ? 1000 : field.key === "monthlyPurchaseFrequency" ? 0.01 : 1}
            />
          )}
        </div>
        <p className="text-xs text-neutral-500">{field.help}</p>
      </div>
    )
  }

  const renderStepContent = () => {
    // Step 0: Intro + Industry Selection
    if (step === 0) {
      return (
        <div className="space-y-8">
          <div className="text-center">
            <p className="text-base md:text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              This audit examines 7 areas where Nigerian businesses lose revenue through unmanaged WhatsApp operations.
              It takes about 3 minutes. Your numbers stay private — we use them only to calculate your results.
            </p>
          </div>
          {/* Estimates Disclaimer */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 max-w-2xl mx-auto">
            <p className="text-sm text-blue-800 leading-relaxed">
              <span className="text-lg mr-2">{"💡"}</span>
              <strong>Quick note:</strong> The numbers you enter here are just estimates — they don’t need to be exact.
              We use them to identify patterns in how your WhatsApp operations affect your revenue.
              Think of it as a rough health check, not an accounting exercise.
              Better estimates give better results, but close enough is good enough.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold font-heading text-neutral-800 mb-4">
              Quick start: Select your industry for pre-filled estimates
            </h2>
            <div className="flex flex-wrap gap-2 justify-center">
              {Object.keys(INDUSTRY_PRESETS).map((industry) => (
                <button
                  key={industry}
                  onClick={() => handleIndustrySelect(industry)}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${selectedIndustry === industry
                    ? "bg-primary-600 text-white shadow-md"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border border-neutral-200"
                  }`}
                >
                  {industry.charAt(0).toUpperCase() + industry.slice(1).replace("-", " ")}
                </button>
              ))}
              <button
                onClick={() => { setSelectedIndustry("custom"); setInputs(DEFAULT_INPUTS); }}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border-2 border-dashed ${selectedIndustry === "custom"
                  ? "bg-primary-600 text-white shadow-md border-primary-600"
                  : "bg-white text-primary-600 hover:bg-primary-50 border-primary-300"
                }`}
              >
                Other / Custom
              </button>
            </div>
            {selectedIndustry && selectedIndustry !== "custom" && (
              <p className="mt-3 text-sm text-green-600 font-medium">
                {"✓"} Industry estimates loaded for {selectedIndustry.charAt(0).toUpperCase() + selectedIndustry.slice(1).replace("-", " ")}. You can adjust any number as you go.
              </p>
            )}
            {selectedIndustry === "custom" && (
              <div className="mt-3 space-y-2">
                <p className="text-sm text-primary-600 font-medium">
                  {"✓"} Default estimates loaded. Enter your industry below and adjust the numbers to match your business.
                </p>
                <input
                  type="text"
                  placeholder="Enter your industry (e.g., Logistics, Fashion, Fintech)"
                  value={leadInfo.industry}
                  onChange={(e) => handleLeadChange("industry", e.target.value)}
                  className="w-full max-w-md px-4 py-2.5 rounded-xl border border-primary-200 bg-white text-neutral-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                />
              </div>
            )}
          </div>
          <div className="text-center pt-4">
            <button
              onClick={() => setStep(1)}
              className="btn-gold text-base px-10 py-4 rounded-full font-semibold"
            >
              Start Your Audit {"→"}
            </button>
          </div>
        </div>
      )
    }

    // Steps 1-7: Leakage Types
    if (step >= 1 && step <= 7) {
      const leakage = LEAKAGE_TYPES[step - 1]
      return (
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-primary-100 flex items-center justify-center text-2xl">
              {leakage.icon}
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold font-heading text-neutral-800">
                {leakage.id}. {leakage.title}
              </h2>
              <p className="text-sm text-neutral-500 mt-1">{leakage.subtitle}</p>
            </div>
          </div>
          <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-100">
            <p className="text-sm text-neutral-600 leading-relaxed">{leakage.description}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leakage.fields.map((field) => renderField(field))}
          </div>
          <div className="flex justify-between pt-4">
            <button
              onClick={() => setStep(step - 1)}
              className="px-6 py-3 rounded-full text-sm font-semibold text-neutral-600 border border-neutral-200 hover:bg-neutral-50 transition-all"
            >
              {"←"} Back
            </button>
            <button
              onClick={() => setStep(step + 1)}
              className="btn-gold text-sm px-8 py-3 rounded-full font-semibold"
            >
              {step === 7 ? "See My Results →" : "Next →"}
            </button>
          </div>
        </div>
      )
    }

    // Step 8: Lead Capture
    if (step === 8) {
      return (
        <div className="space-y-8">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-accent-50 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-accent-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-neutral-800 mb-2">
              Your Audit Is Complete
            </h2>
            <p className="text-neutral-600 max-w-lg mx-auto">
              Enter your details below to see your personalized WhatsApp Leakage Report with specific recovery recommendations.
            </p>
          </div>
          <div className="max-w-md mx-auto space-y-4">
            {[
              { key: "name" as const, label: "Your Name", type: "text", placeholder: "e.g. Chidi Okonkwo" },
              { key: "email" as const, label: "Email Address", type: "email", placeholder: "e.g. chidi@business.com" },
              { key: "phone" as const, label: "Phone Number", type: "tel", placeholder: "e.g. 0801 234 5678" },
              { key: "businessName" as const, label: "Business Name", type: "text", placeholder: "e.g. Okonkwo Interiors" },
            ].map((f) => (
              <div key={f.key} className="space-y-1">
                <label className="block text-sm font-semibold text-neutral-700">{f.label}</label>
                <input
                  type={f.type}
                  value={leadInfo[f.key]}
                  onChange={(e) => handleLeadChange(f.key, e.target.value)}
                  placeholder={f.placeholder}
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-neutral-800 text-base focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all ${leadErrors[f.key] ? "border-red-400" : "border-neutral-200"}`}
                />
                {leadErrors[f.key] && <p className="text-xs text-red-500">{leadErrors[f.key]}</p>}
              </div>
            ))}
            <div className="space-y-1">
              <label className="block text-sm font-semibold text-neutral-700">Industry</label>
              <select
                value={leadInfo.industry}
                onChange={(e) => handleLeadChange("industry", e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border bg-white text-neutral-800 text-base focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all ${leadErrors.industry ? "border-red-400" : "border-neutral-200"}`}
              >
                <option value="">Select your industry</option>
                {Object.keys(INDUSTRY_PRESETS).map((ind) => (
                  <option key={ind} value={ind.charAt(0).toUpperCase() + ind.slice(1).replace("-", " ")}>
                    {ind.charAt(0).toUpperCase() + ind.slice(1).replace("-", " ")}
                  </option>
                ))}
                <option value="Other">Other</option>
              </select>
              {leadErrors.industry && <p className="text-xs text-red-500">{leadErrors.industry}</p>}
            </div>
          </div>
          <div className="flex justify-between pt-4 max-w-md mx-auto">
            <button
              onClick={() => setStep(7)}
              className="px-6 py-3 rounded-full text-sm font-semibold text-neutral-600 border border-neutral-200 hover:bg-neutral-50 transition-all"
            >
              {"←"} Back
            </button>
            <button
              onClick={handleSubmitLead}
              className="btn-gold text-base px-8 py-4 rounded-full font-semibold"
            >
              Show My Results {"→"}
            </button>
          </div>
          <p className="text-xs text-neutral-400 text-center max-w-md mx-auto">
            Your information is kept confidential. We use it only to personalize your report and may follow up with relevant insights.
          </p>
        </div>
      )
    }

    // Step 9: Results
    if (step === 9 && results) {
      const totalMonthly = results.reduce((sum, r) => sum + r.monthly, 0)
      const totalAnnual = results.reduce((sum, r) => sum + r.annual, 0)
      const severityScore = getSeverityScore(results, inputs)
      const severity = getSeverityLabel(severityScore)
      const sorted = [...results].sort((a, b) => b.annual - a.annual)

      return (
        <div ref={resultsRef} className="space-y-8 animate-fadeIn">
          {/* Severity Banner */}
          <div className={`rounded-2xl p-6 border ${severity.bg}`}>
            <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
              <div className="flex-shrink-0">
                <div className={`text-5xl font-bold ${severity.color}`}>{severityScore}</div>
                <div className="text-xs text-neutral-500 mt-1">out of 100</div>
              </div>
              <div>
                <h3 className={`text-xl font-bold ${severity.color}`}>Leakage Severity: {severity.label}</h3>
                <p className="text-sm text-neutral-600 mt-1">{getSeverityDescription(severityScore)}</p>
              </div>
            </div>
          </div>

          {/* Total Leakage */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6 md:p-8 text-center">
            <p className="text-sm font-medium text-red-700 mb-2">Your Total Annual WhatsApp Leakage</p>
            <p className="text-4xl md:text-5xl font-bold text-red-800">{formatNaira(totalAnnual)}</p>
            <p className="text-sm text-red-600 mt-2">{formatNaira(totalMonthly)} per month</p>
          </div>

          {/* Leakage Breakdown Table */}
          <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
            <div className="px-6 py-4 bg-neutral-50 border-b border-neutral-200">
              <h3 className="text-lg font-bold font-heading text-neutral-800">Leakage Breakdown</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neutral-100">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Leakage Type</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Monthly</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Annual</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, i) => (
                    <tr key={i} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{LEAKAGE_TYPES[i].icon}</span>
                          <div>
                            <p className="text-sm font-semibold text-neutral-800">{r.label}</p>
                            <p className="text-xs text-neutral-500">{LEAKAGE_TYPES[i].subtitle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3 text-right text-sm font-medium text-neutral-700">{formatNaira(r.monthly)}</td>
                      <td className="px-6 py-3 text-right text-sm font-bold text-red-700">{formatNaira(r.annual)}</td>
                    </tr>
                  ))}
                  <tr className="bg-neutral-800 text-white">
                    <td className="px-6 py-4 font-bold">TOTAL LEAKAGE</td>
                    <td className="px-6 py-4 text-right font-bold">{formatNaira(totalMonthly)}</td>
                    <td className="px-6 py-4 text-right font-bold text-lg">{formatNaira(totalAnnual)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Priority Actions */}
          <div className="bg-neutral-50 rounded-2xl p-6 md:p-8 border border-neutral-100">
            <h3 className="text-xl font-bold font-heading text-neutral-800 mb-4">Your Priority Actions</h3>
            <div className="space-y-4">
              {sorted.slice(0, 3).map((r, i) => (
                <div key={i} className="flex items-start gap-4 bg-white rounded-xl p-4 border border-neutral-100">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-800">{r.label}</p>
                    <p className="text-sm text-red-600 font-medium">{formatNaira(r.annual)} annual loss</p>
                    <p className="text-xs text-neutral-500 mt-1">
                      {i === 0 ? "This is your biggest opportunity. Fixing this alone could transform your revenue." :
                       i === 1 ? `Combined with Priority 1, you could recover ${formatNaira(sorted[0].annual + r.annual)} annually.` :
                       `Your top 3 leakage types account for ${Math.round(((sorted[0].annual + sorted[1].annual + r.annual) / totalAnnual) * 100)}% of your total loss.`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PDF Download */}
          <div className="text-center">
            <button
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold border-2 border-primary-600 text-primary-600 hover:bg-primary-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGeneratingPdf ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Generating PDF...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Full PDF Report
                </>
              )}
            </button>
          </div>

          {/* CTA */}
          <div className="section-dark rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold font-heading mb-4">
              Ready to recover{" "}
              <span className="gradient-text-light">{formatNaira(totalAnnual)}</span>?
            </h3>
            <p className="text-neutral-400 mb-8 max-w-lg mx-auto">
              Book a free Business Technology Review with Marketing Effect. In 45 minutes, we will verify these numbers against your actual business data and show you a customized recovery plan.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/getting-started?utm_source=audit&utm_medium=tool&utm_campaign=leakage_audit" className="btn-gold text-base px-8 py-4">
                Book Your FREE Business Technology Review
              </Link>
              <Link href="/how-we-work?utm_source=audit&utm_medium=tool&utm_campaign=leakage_audit" className="btn-outline">
                See How We Work
              </Link>
            </div>
          </div>

          {/* Fine Print */}
          <p className="text-xs text-neutral-400 text-center mt-6">
            Calculations are based on the information you provided and use conservative industry benchmarks.
            Actual results may vary based on implementation quality, market conditions, and business-specific factors.
            These are estimates, not guarantees.
          </p>
        </div>
      )
    }

    return null
  }

  // ============================================================================
  // MAIN RENDER
  // ============================================================================
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="section-dark py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
            Free Diagnostic Tool
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
            How Much Revenue Is{" "}
            <span className="gradient-text-light">Leaking Through Your WhatsApp?</span>
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto">
            Most Nigerian businesses lose millions through unmanaged WhatsApp operations without knowing it.
            This 3-minute audit reveals exactly where your revenue is leaking — and how much.
          </p>
        </div>
      </section>

      {/* Progress Bar */}
      {step > 0 && step < 9 && (
        <div className="bg-white border-b border-neutral-100 sticky top-16 z-40">
          <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-neutral-500">
                {step <= 7 ? `Step ${step} of 7 — ${LEAKAGE_TYPES[step - 1].title}` : "Almost done!"}
              </span>
              <span className="text-xs font-medium text-primary-600">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          {renderStepContent()}
        </div>
      </section>
    </div>
  )
}
