import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const required = ['businessName', 'industry', 'businessDescription', 'contactName', 'contactEmail', 'contactPhone']
    for (const field of required) {
      if (!body[field]?.trim()) {
        return NextResponse.json(
          { error: `${field} is required.` },
          { status: 400 }
        )
      }
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.contactEmail)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      )
    }

    const apiKey = process.env.BREVO_API_KEY
    if (!apiKey) {
      console.error('BREVO_API_KEY is not set')
      return NextResponse.json(
        { error: 'Server configuration error.' },
        { status: 500 }
      )
    }

    // Split contact name
    const nameParts = body.contactName.trim().split(/\s+/)
    const firstName = nameParts[0] || ''
    const lastName = nameParts.slice(1).join(' ') || ''

    // Format products/services for storage
    const productsFormatted = (body.productsServices || [])
      .filter((p: { name: string }) => p.name?.trim())
      .map((p: { name: string; priceRange: string }) => `${p.name} (${p.priceRange || 'N/A'})`)
      .join('; ')

    // --- Step 1: Add/update contact in Brevo ---
    try {
      const contactRes = await fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'content-type': 'application/json',
          'api-key': apiKey,
        },
        body: JSON.stringify({
          email: body.contactEmail,
          listIds: [2],
          attributes: {
            FIRSTNAME: firstName,
            LASTNAME: lastName,
            SMS: body.contactPhone || '',
            COMPANY: body.businessName || '',
          },
          updateEnabled: true,
        }),
      })

      if (!contactRes.ok) {
        const errData = await contactRes.json().catch(() => ({}))
        console.error('Brevo contact error:', contactRes.status, errData)
      }
    } catch (contactErr) {
      console.error('Brevo contact request failed:', contactErr)
    }

    // --- Step 2: Send notification email ---
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto;">
        <div style="background: #1a1a2e; padding: 24px; border-radius: 12px 12px 0 0;">
          <h1 style="color: #d4940a; margin: 0; font-size: 22px;">New Intake Form: Customer Reactivation</h1>
          <p style="color: #999; margin: 8px 0 0; font-size: 14px;">A new client has completed the intake form</p>
        </div>
        <div style="background: #ffffff; padding: 24px; border: 1px solid #e5e5e5;">

          <h2 style="color: #1a1a2e; font-size: 18px; border-bottom: 2px solid #d4940a; padding-bottom: 8px;">Business Basics</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333; width: 200px;">Business Name</td><td style="padding: 8px 0; color: #555;">${body.businessName}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Industry</td><td style="padding: 8px 0; color: #555;">${body.industry}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333; vertical-align: top;">Description</td><td style="padding: 8px 0; color: #555;">${body.businessDescription}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Years in Operation</td><td style="padding: 8px 0; color: #555;">${body.yearsInOperation || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Location(s)</td><td style="padding: 8px 0; color: #555;">${body.locations || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Website</td><td style="padding: 8px 0; color: #555;">${body.websiteUrl || 'Not provided'}</td></tr>
          </table>

          <h2 style="color: #1a1a2e; font-size: 18px; border-bottom: 2px solid #d4940a; padding-bottom: 8px;">Products & Services</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333; width: 200px; vertical-align: top;">Products/Services</td><td style="padding: 8px 0; color: #555;">${productsFormatted || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Best-Selling</td><td style="padding: 8px 0; color: #555;">${body.bestSelling || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Avg Transaction Value</td><td style="padding: 8px 0; color: #555;">&#8358;${body.avgTransactionValue || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333; vertical-align: top;">Differentiator</td><td style="padding: 8px 0; color: #555;">${body.differentiator || 'Not provided'}</td></tr>
          </table>

          <h2 style="color: #1a1a2e; font-size: 18px; border-bottom: 2px solid #d4940a; padding-bottom: 8px;">Customer Profile</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333; width: 200px; vertical-align: top;">Typical Customer</td><td style="padding: 8px 0; color: #555;">${body.typicalCustomer || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Discovery Channels</td><td style="padding: 8px 0; color: #555;">${(body.discoveryChannels || []).join(', ') || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333; vertical-align: top;">Common Questions</td><td style="padding: 8px 0; color: #555;">${body.commonQuestions || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333; vertical-align: top;">Common Complaints</td><td style="padding: 8px 0; color: #555;">${body.commonComplaints || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Est. Past Customers</td><td style="padding: 8px 0; color: #555;">${body.estimatedPastCustomers || 'Not provided'}</td></tr>
          </table>

          <h2 style="color: #1a1a2e; font-size: 18px; border-bottom: 2px solid #d4940a; padding-bottom: 8px;">Communication Preferences</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333; width: 200px;">Preferred Tone</td><td style="padding: 8px 0; color: #555;">${body.communicationTone || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Uses WhatsApp</td><td style="padding: 8px 0; color: #555;">${body.usesWhatsApp || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">WhatsApp Business</td><td style="padding: 8px 0; color: #555;">${body.hasWhatsAppBusiness || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Email Tool</td><td style="padding: 8px 0; color: #555;">${body.currentEmailTool || 'None'}</td></tr>
          </table>

          <h2 style="color: #1a1a2e; font-size: 18px; border-bottom: 2px solid #d4940a; padding-bottom: 8px;">Contact Information</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333; width: 200px;">Name</td><td style="padding: 8px 0; color: #555;">${body.contactName}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Email</td><td style="padding: 8px 0; color: #555;"><a href="mailto:${body.contactEmail}" style="color: #4f46e5;">${body.contactEmail}</a></td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #333;">Phone/WhatsApp</td><td style="padding: 8px 0; color: #555;">${body.contactPhone}</td></tr>
          </table>
        </div>
        <div style="background: #f8f8f8; padding: 16px 24px; border-radius: 0 0 12px 12px; border: 1px solid #e5e5e5; border-top: none;">
          <p style="margin: 0; font-size: 12px; color: #999;">Submitted via the Marketing4Effect Customer Reactivation intake form.</p>
        </div>
      </div>
    `

    try {
      const emailRes = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'content-type': 'application/json',
          'api-key': apiKey,
        },
        body: JSON.stringify({
          sender: {
            name: 'M4E Intake Form',
            email: 'info@marketing4effect.com',
          },
          to: [
            { email: 'info@marketing4effect.com', name: 'Marketing4Effect' },
            { email: 'ihe100@gmail.com', name: 'Kemba' },
          ],
          replyTo: { email: body.contactEmail, name: body.contactName },
          subject: `Intake Form: ${body.businessName} (${body.industry})`,
          htmlContent: htmlBody,
        }),
      })

      if (!emailRes.ok) {
        const errData = await emailRes.json().catch(() => ({}))
        console.error('Brevo email error:', emailRes.status, errData)
        return NextResponse.json(
          { error: 'Failed to send notification. Please try again or email us directly at info@marketing4effect.com.' },
          { status: 500 }
        )
      }
    } catch (emailErr) {
      console.error('Brevo email request failed:', emailErr)
      return NextResponse.json(
        { error: 'Failed to send notification. Please try again or email us directly at info@marketing4effect.com.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Intake API error:', err)
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}
