import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, company, budget, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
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

    // Split name into first and last
    const nameParts = name.trim().split(/\s+/)
    const firstName = nameParts[0] || ''
    const lastName = nameParts.slice(1).join(' ') || ''

    // --- Step 1: Add contact to Brevo ---
    try {
      const contactRes = await fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'content-type': 'application/json',
          'api-key': apiKey,
        },
        body: JSON.stringify({
          email,
          listIds: [2],
          attributes: {
            FIRSTNAME: firstName,
            LASTNAME: lastName,
            COMPANY: company || '',
            SMS: phone || '',
          },
          updateEnabled: true,
        }),
      })

      if (!contactRes.ok) {
        const errData = await contactRes.json().catch(() => ({}))
        console.error('Brevo contact error:', contactRes.status, errData)
        // Don't fail the whole request if contact creation fails
        // (e.g. contact may already exist)
      }
    } catch (contactErr) {
      console.error('Brevo contact request failed:', contactErr)
    }

    // --- Step 2: Send notification email ---
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #1a1a2e; padding: 24px; border-radius: 12px 12px 0 0;">
          <h1 style="color: #d4940a; margin: 0; font-size: 22px;">New Lead from M4E Website</h1>
        </div>
        <div style="background: #ffffff; padding: 24px; border: 1px solid #e5e5e5;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #333; width: 140px;">Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #555;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #333;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #555;"><a href="mailto:${email}" style="color: #4f46e5;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #333;">Phone</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #555;">${phone || 'Not provided'}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #333;">Company</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #555;">${company || 'Not provided'}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #333;">Budget Range</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #555;">${budget || 'Not selected'}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #333; vertical-align: top;">Message</td>
              <td style="padding: 10px 0; color: #555; white-space: pre-wrap;">${message}</td>
            </tr>
          </table>
        </div>
        <div style="background: #f8f8f8; padding: 16px 24px; border-radius: 0 0 12px 12px; border: 1px solid #e5e5e5; border-top: none;">
          <p style="margin: 0; font-size: 12px; color: #999;">This lead was submitted via the Marketing4Effect website contact form.</p>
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
            name: 'M4E Website',
            email: 'info@marketing4effect.com',
          },
          to: [
            { email: 'info@marketing4effect.com', name: 'Marketing4Effect' },
            { email: 'ihe100@gmail.com', name: 'Kemba' },
          ],
          replyTo: { email, name },
          subject: `New Lead: ${name} from ${company || 'Website'}`,
          htmlContent: htmlBody,
        }),
      })

      if (!emailRes.ok) {
        const errData = await emailRes.json().catch(() => ({}))
        console.error('Brevo email error:', emailRes.status, errData)
        return NextResponse.json(
          { error: 'Failed to send notification. Please try again or email us directly.' },
          { status: 500 }
        )
      }
    } catch (emailErr) {
      console.error('Brevo email request failed:', emailErr)
      return NextResponse.json(
        { error: 'Failed to send notification. Please try again or email us directly.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}
