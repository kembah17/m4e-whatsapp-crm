import { NextRequest, NextResponse } from 'next/server'
import { jsPDF } from 'jspdf'

// M4E Brand Colors
const MIDNIGHT = [27, 31, 59] as const // #1B1F3B
const GOLD = [201, 168, 76] as const // #C9A84C
const WHITE = [255, 255, 255] as const
const LIGHT_GRAY = [245, 245, 245] as const
const DARK_TEXT = [30, 30, 30] as const
const MUTED = [120, 120, 120] as const
const RED = [200, 50, 50] as const

interface LeakageResult {
  label: string
  monthly: number
  annual: number
}

interface LeadInfo {
  name: string
  email: string
  phone: string
  businessName: string
  industry: string
}

interface AuditData {
  inputs: Record<string, number>
  leadInfo: LeadInfo
  results: LeakageResult[]
}

const LEAKAGE_DESCRIPTIONS: Record<string, { problem: string; solution: string }> = {
  "Response Leakage": {
    problem: "Messages that go unanswered or are answered too late. When a customer sends an inquiry and your team takes hours to respond, that customer has likely already bought from whoever replied first.",
    solution: "Implement automated instant acknowledgment, route messages to available staff, set response time alerts, and use AI-powered quick replies for common inquiries.",
  },
  "Knowledge Leakage": {
    problem: "Customer relationships that walk out the door when staff leave. Every relationship lives on personal phones. When staff leave, those relationships leave with them.",
    solution: "Centralize all customer conversations in a shared CRM. Every interaction is logged, every preference recorded, every relationship preserved regardless of staff changes.",
  },
  "Follow-Up Leakage": {
    problem: "Interested customers who slip through the cracks. Without systematic follow-up, warm leads go cold and buy elsewhere.",
    solution: "Implement automated follow-up sequences triggered by customer status. Set reminders, create drip campaigns, and ensure no warm lead goes uncontacted.",
  },
  "Data Leakage": {
    problem: "Business intelligence you generate but never capture. Every WhatsApp conversation contains valuable data about what customers want, but without a system to capture it, you make decisions based on gut feeling.",
    solution: "Use conversation analytics to automatically tag and categorize customer interactions. Extract trends, preferences, and feedback to inform business decisions.",
  },
  "Dormant Customer Leakage": {
    problem: "Existing customers who have stopped buying. Your most valuable asset is your existing customer database, but most businesses have never systematically contacted customers who stopped buying.",
    solution: "Implement automated reactivation campaigns targeting dormant customers with personalized offers based on their purchase history and preferences.",
  },
  "Payment Leakage": {
    problem: "Revenue that disappears between 'I want to buy' and 'I have paid.' In Nigeria's cash-and-transfer economy, this gap is where significant revenue disappears.",
    solution: "Implement automated payment reminders, provide multiple payment options within WhatsApp, and create urgency with time-limited offers and payment tracking.",
  },
  "Intelligence Leakage": {
    problem: "Competitive and market intelligence you are missing. Your WhatsApp conversations contain competitor intelligence that most businesses never extract.",
    solution: "Use conversation monitoring to flag competitor mentions, track market trends, and build competitive intelligence dashboards from your own customer interactions.",
  },
}

function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

function addWrappedText(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const lines = doc.splitTextToSize(text, maxWidth)
  for (let i = 0; i < lines.length; i++) {
    if (y > 270) {
      doc.addPage()
      y = 25
    }
    doc.text(lines[i], x, y)
    y += lineHeight
  }
  return y
}

export async function POST(request: NextRequest) {
  try {
    const data: AuditData = await request.json()
    const { leadInfo, results } = data

    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
    const pageWidth = 210
    const margin = 20
    const contentWidth = pageWidth - margin * 2

    // ========================================================================
    // COVER PAGE
    // ========================================================================
    // Dark background
    doc.setFillColor(...MIDNIGHT)
    doc.rect(0, 0, pageWidth, 297, 'F')

    // Gold accent line
    doc.setFillColor(...GOLD)
    doc.rect(margin, 50, 40, 2, 'F')

    // Title
    doc.setTextColor(...WHITE)
    doc.setFontSize(28)
    doc.setFont('helvetica', 'bold')
    doc.text('WhatsApp Revenue', margin, 70)
    doc.text('Leakage Audit', margin, 82)

    // Gold subtitle
    doc.setTextColor(...GOLD)
    doc.setFontSize(14)
    doc.setFont('helvetica', 'normal')
    doc.text('Confidential Report', margin, 100)

    // Business info
    doc.setTextColor(...WHITE)
    doc.setFontSize(12)
    doc.text(`Prepared for: ${leadInfo.businessName}`, margin, 120)
    doc.text(`Contact: ${leadInfo.name}`, margin, 130)
    doc.text(`Industry: ${leadInfo.industry}`, margin, 140)
    doc.text(`Date: ${new Date().toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })}`, margin, 150)

    // Total leakage highlight
    const totalAnnual = results.reduce((sum, r) => sum + r.annual, 0)
    const totalMonthly = results.reduce((sum, r) => sum + r.monthly, 0)

    doc.setFillColor(...GOLD)
    doc.roundedRect(margin, 170, contentWidth, 50, 3, 3, 'F')
    doc.setTextColor(...MIDNIGHT)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    doc.text('ESTIMATED ANNUAL REVENUE LEAKAGE', margin + 10, 185)
    doc.setFontSize(26)
    doc.setFont('helvetica', 'bold')
    doc.text(formatNaira(totalAnnual), margin + 10, 200)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    doc.text(`${formatNaira(totalMonthly)} per month`, margin + 10, 212)

    // Footer
    doc.setTextColor(150, 150, 160)
    doc.setFontSize(9)
    doc.text('Marketing Effect', margin, 270)
    doc.text('Harmonious synergy of business and technology', margin, 276)
    doc.text('www.marketing4effect.com', margin, 282)

    // ========================================================================
    // EXECUTIVE SUMMARY PAGE
    // ========================================================================
    doc.addPage()
    let y = 25

    // Header bar
    doc.setFillColor(...MIDNIGHT)
    doc.rect(0, 0, pageWidth, 15, 'F')
    doc.setTextColor(...GOLD)
    doc.setFontSize(8)
    doc.text('WHATSAPP REVENUE LEAKAGE AUDIT', margin, 10)
    doc.text(leadInfo.businessName.toUpperCase(), pageWidth - margin, 10, { align: 'right' })

    // Section title
    doc.setTextColor(...MIDNIGHT)
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')
    doc.text('Executive Summary', margin, y + 10)
    y += 15

    doc.setFillColor(...GOLD)
    doc.rect(margin, y, 30, 1.5, 'F')
    y += 10

    doc.setTextColor(...DARK_TEXT)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    y = addWrappedText(
      doc,
      `This audit analyzed 7 areas where ${leadInfo.businessName} may be losing revenue through unmanaged WhatsApp operations. Based on the information provided, the estimated total annual leakage is ${formatNaira(totalAnnual)}.`,
      margin,
      y,
      contentWidth,
      5
    )
    y += 5

    y = addWrappedText(
      doc,
      'The figures below represent revenue that is likely being lost due to gaps in WhatsApp business management. These are conservative estimates based on industry benchmarks and the numbers you provided.',
      margin,
      y,
      contentWidth,
      5
    )
    y += 10

    // Summary table
    doc.setFillColor(...MIDNIGHT)
    doc.rect(margin, y, contentWidth, 8, 'F')
    doc.setTextColor(...WHITE)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'bold')
    doc.text('LEAKAGE TYPE', margin + 4, y + 5.5)
    doc.text('MONTHLY', margin + 110, y + 5.5)
    doc.text('ANNUAL', margin + 145, y + 5.5)
    y += 8

    const sorted = [...results].sort((a, b) => b.annual - a.annual)
    sorted.forEach((r, i) => {
      const rowY = y + i * 8
      if (i % 2 === 0) {
        doc.setFillColor(...LIGHT_GRAY)
        doc.rect(margin, rowY, contentWidth, 8, 'F')
      }
      doc.setTextColor(...DARK_TEXT)
      doc.setFontSize(9)
      doc.setFont('helvetica', 'normal')
      doc.text(r.label, margin + 4, rowY + 5.5)
      doc.text(formatNaira(r.monthly), margin + 110, rowY + 5.5)
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(...RED)
      doc.text(formatNaira(r.annual), margin + 145, rowY + 5.5)
    })
    y += sorted.length * 8

    // Total row
    doc.setFillColor(...MIDNIGHT)
    doc.rect(margin, y, contentWidth, 10, 'F')
    doc.setTextColor(...GOLD)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('TOTAL LEAKAGE', margin + 4, y + 7)
    doc.text(formatNaira(totalMonthly), margin + 110, y + 7)
    doc.text(formatNaira(totalAnnual), margin + 145, y + 7)
    y += 18

    // Priority actions
    doc.setTextColor(...MIDNIGHT)
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('Priority Actions', margin, y)
    y += 3
    doc.setFillColor(...GOLD)
    doc.rect(margin, y, 25, 1.5, 'F')
    y += 8

    sorted.slice(0, 3).forEach((r, i) => {
      doc.setFillColor(250, 245, 235)
      doc.roundedRect(margin, y, contentWidth, 14, 2, 2, 'F')
      doc.setFillColor(...GOLD)
      doc.circle(margin + 7, y + 7, 4, 'F')
      doc.setTextColor(...MIDNIGHT)
      doc.setFontSize(10)
      doc.setFont('helvetica', 'bold')
      doc.text(`${i + 1}`, margin + 5.5, y + 9)
      doc.text(r.label, margin + 16, y + 6)
      doc.setTextColor(...RED)
      doc.setFontSize(9)
      doc.setFont('helvetica', 'normal')
      doc.text(`${formatNaira(r.annual)} annual loss`, margin + 16, y + 12)
      y += 17
    })

    // ========================================================================
    // DETAILED LEAKAGE PAGES
    // ========================================================================
    results.forEach((r, i) => {
      doc.addPage()
      let py = 25

      // Header bar
      doc.setFillColor(...MIDNIGHT)
      doc.rect(0, 0, pageWidth, 15, 'F')
      doc.setTextColor(...GOLD)
      doc.setFontSize(8)
      doc.text('WHATSAPP REVENUE LEAKAGE AUDIT', margin, 10)
      doc.text(`SECTION ${i + 1} OF 7`, pageWidth - margin, 10, { align: 'right' })

      // Section number badge
      doc.setFillColor(...GOLD)
      doc.circle(margin + 8, py + 5, 8, 'F')
      doc.setTextColor(...MIDNIGHT)
      doc.setFontSize(14)
      doc.setFont('helvetica', 'bold')
      doc.text(`${i + 1}`, margin + 5.5, py + 8.5)

      // Title
      doc.setTextColor(...MIDNIGHT)
      doc.setFontSize(18)
      doc.text(r.label, margin + 22, py + 9)
      py += 20

      // Leakage amount box
      doc.setFillColor(255, 240, 240)
      doc.roundedRect(margin, py, contentWidth, 18, 2, 2, 'F')
      doc.setDrawColor(200, 50, 50)
      doc.setLineWidth(0.3)
      doc.roundedRect(margin, py, contentWidth, 18, 2, 2, 'S')
      doc.setTextColor(...RED)
      doc.setFontSize(9)
      doc.setFont('helvetica', 'normal')
      doc.text('ESTIMATED ANNUAL LOSS', margin + 6, py + 6)
      doc.setFontSize(16)
      doc.setFont('helvetica', 'bold')
      doc.text(formatNaira(r.annual), margin + 6, py + 14)
      doc.setTextColor(...MUTED)
      doc.setFontSize(9)
      doc.setFont('helvetica', 'normal')
      doc.text(`${formatNaira(r.monthly)} / month`, margin + 90, py + 14)
      py += 25

      // Problem description
      const desc = LEAKAGE_DESCRIPTIONS[r.label]
      if (desc) {
        doc.setTextColor(...MIDNIGHT)
        doc.setFontSize(12)
        doc.setFont('helvetica', 'bold')
        doc.text('The Problem', margin, py)
        py += 6
        doc.setTextColor(...DARK_TEXT)
        doc.setFontSize(10)
        doc.setFont('helvetica', 'normal')
        py = addWrappedText(doc, desc.problem, margin, py, contentWidth, 5)
        py += 8

        doc.setTextColor(...MIDNIGHT)
        doc.setFontSize(12)
        doc.setFont('helvetica', 'bold')
        doc.text('The Solution', margin, py)
        py += 6
        doc.setTextColor(...DARK_TEXT)
        doc.setFontSize(10)
        doc.setFont('helvetica', 'normal')
        py = addWrappedText(doc, desc.solution, margin, py, contentWidth, 5)
      }

      // Footer
      doc.setTextColor(...MUTED)
      doc.setFontSize(8)
      doc.text('Marketing Effect | www.marketing4effect.com', margin, 288)
    })

    // ========================================================================
    // CTA PAGE
    // ========================================================================
    doc.addPage()
    doc.setFillColor(...MIDNIGHT)
    doc.rect(0, 0, pageWidth, 297, 'F')

    doc.setFillColor(...GOLD)
    doc.rect(margin, 60, 40, 2, 'F')

    doc.setTextColor(...WHITE)
    doc.setFontSize(24)
    doc.setFont('helvetica', 'bold')
    doc.text('Ready to Recover', margin, 80)
    doc.setTextColor(...GOLD)
    doc.text(`${formatNaira(totalAnnual)}?`, margin, 92)

    doc.setTextColor(200, 200, 210)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    let ctaY = 110
    ctaY = addWrappedText(
      doc,
      'Book a free Business Technology Review with Marketing Effect. In 45 minutes, we will verify these numbers against your actual business data and show you a customized recovery plan.',
      margin,
      ctaY,
      contentWidth,
      6
    )
    ctaY += 10

    // CTA box
    doc.setFillColor(...GOLD)
    doc.roundedRect(margin, ctaY, contentWidth, 30, 3, 3, 'F')
    doc.setTextColor(...MIDNIGHT)
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('Book Your Free Business Technology Review', margin + 10, ctaY + 13)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('Visit: marketing4effect.com/audit', margin + 10, ctaY + 22)

    ctaY += 45
    doc.setTextColor(200, 200, 210)
    doc.setFontSize(10)
    doc.text('Contact us:', margin, ctaY)
    ctaY += 7
    doc.text('WhatsApp: +234 814 009 2215', margin, ctaY)
    ctaY += 7
    doc.text('Email: info@marketing4effect.com', margin, ctaY)
    ctaY += 7
    doc.text('Web: www.marketing4effect.com', margin, ctaY)

    // Disclaimer
    doc.setTextColor(100, 100, 110)
    doc.setFontSize(7)
    let disclaimerY = 250
    disclaimerY = addWrappedText(
      doc,
      'Disclaimer: The figures in this report are estimates based on the information you provided and conservative industry benchmarks. Actual results may vary based on implementation quality, market conditions, and business-specific factors. These are projections, not guarantees. Marketing Effect makes no warranty regarding the accuracy of these estimates.',
      margin,
      disclaimerY,
      contentWidth,
      4
    )

    doc.setTextColor(150, 150, 160)
    doc.setFontSize(8)
    doc.text('Marketing Effect | Harmonious synergy of business and technology', margin, 285)

    // Generate PDF buffer
    const pdfOutput = doc.output('arraybuffer')

    return new NextResponse(pdfOutput, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="WhatsApp-Leakage-Audit-${leadInfo.businessName.replace(/\s+/g, '-')}.pdf"`,
      },
    })
  } catch (error) {
    console.error('PDF generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate PDF report' },
      { status: 500 }
    )
  }
}
