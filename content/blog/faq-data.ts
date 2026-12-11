import type { FAQItem } from '@/components/FAQSection'

export const blogFAQs: Record<string, FAQItem[]> = {
  '7-ways-whatsapp-losing-money': [
    {
      question: 'How much revenue do Nigerian businesses lose through unmanaged WhatsApp?',
      answer: 'Most Nigerian businesses lose between 20-40% of potential revenue through WhatsApp leakage — missed messages, lost conversations when staff leave, forgotten follow-ups, and customers who enquire but never get a response. A business handling 50 enquiries per day could be losing 10-20 sales weekly without realising it.',
    },
    {
      question: 'What is WhatsApp leakage and how does it affect my business?',
      answer: 'WhatsApp leakage refers to the seven ways businesses lose money through unmanaged WhatsApp: lost conversations, staff taking customer contacts when they leave, missed follow-ups, no conversation history, duplicate responses from multiple staff, inability to track which messages convert to sales, and zero analytics on customer behaviour.',
    },
    {
      question: 'Can I use regular WhatsApp Business app for my growing company?',
      answer: 'The free WhatsApp Business app works for sole traders handling under 20 messages daily. Once your business grows beyond that — multiple staff, hundreds of customers, campaigns — you need a WhatsApp CRM or the Business API. The free app has no team inbox, no automation, no analytics, and no way to prevent staff from taking your customer list.',
    },
    {
      question: 'How do I stop staff from taking my customer contacts when they leave?',
      answer: 'Use a WhatsApp CRM that centralises all conversations in a shared inbox. When conversations happen through the CRM rather than personal phones, your customer data stays with your business. The M4E Business Growth Engine stores every contact, conversation, and transaction centrally — so no single employee can walk away with your customer relationships.',
    },
    {
      question: 'What is the first step to fixing WhatsApp revenue leakage in my business?',
      answer: 'Start with a WhatsApp audit: count how many enquiries you receive daily, how many get responses within 30 minutes, how many convert to sales, and how many fall through the cracks. This baseline shows you exactly where money is leaking. A free business technology review from M4E can do this assessment for you.',
    },
  ],

  '90-day-customer-reactivation-playbook': [
    {
      question: 'What is customer reactivation and why is it cheaper than finding new customers?',
      answer: 'Customer reactivation is the process of re-engaging customers who have stopped buying from you. It costs 5-7 times less than acquiring new customers because these people already know your business, have purchased before, and trusted you with their money. In Nigeria, where advertising costs keep rising, reactivating dormant customers is the fastest path to revenue growth.',
    },
    {
      question: 'How long does it take to reactivate dormant customers in Nigeria?',
      answer: 'A structured reactivation campaign typically shows results within 30 days, with the full 90-day playbook delivering 15-30% reactivation rates. The first 30 days focus on quick wins — reaching out to recently lapsed customers. Days 31-60 target longer-dormant customers with stronger offers. Days 61-90 focus on win-back campaigns for the hardest-to-reach segment.',
    },
    {
      question: 'What channels work best for customer reactivation in Nigeria?',
      answer: 'WhatsApp is the most effective reactivation channel in Nigeria with 80%+ open rates, compared to 15-25% for email and 5-10% for SMS. The ideal approach combines WhatsApp as the primary channel with email and SMS as supporting channels. Personalised WhatsApp messages referencing past purchases consistently outperform generic broadcast messages.',
    },
    {
      question: 'How do I segment my dormant customers for a reactivation campaign?',
      answer: 'Segment by recency: 30-90 days dormant (warm — easiest to reactivate), 90-180 days (cooling — need a compelling reason), and 180+ days (cold — need a strong offer). Within each segment, further divide by purchase value and frequency. High-value frequent buyers deserve personal outreach; low-value one-time buyers can receive automated campaigns.',
    },
    {
      question: 'What reactivation message gets the best response rate from Nigerian customers?',
      answer: `The highest-performing reactivation messages are personal, reference the customer by name and their last purchase, and offer genuine value — not just discounts. For example: "Good afternoon [Name], we noticed you haven't ordered [product] since [month]. We've improved [specific thing] and would love you to try it. Here's 15% off your next order." This approach consistently achieves 25-35% response rates.`,
    },
  ],

  'whatsapp-crm-nigeria-complete-guide': [
    {
      question: 'What is a WhatsApp CRM and how is it different from regular WhatsApp Business?',
      answer: 'A WhatsApp CRM is a platform that connects to the WhatsApp Business API to provide team inbox access, automated responses, customer profiles, campaign management, and analytics — features the free WhatsApp Business app does not offer. While WhatsApp Business is designed for one person on one phone, a WhatsApp CRM lets your entire team manage conversations from computers with full customer history.',
    },
    {
      question: 'Which WhatsApp CRM is best for Nigerian businesses?',
      answer: 'The best WhatsApp CRM for Nigerian businesses should understand local payment methods, support Pidgin English, price in naira, and handle Nigerian phone number formats. Options include the M4E Business Growth Engine (built specifically for Nigeria with debt tracking and trust scoring), WATI, Respond.io, and Go4WhatsUp. The right choice depends on your business size, budget, and specific needs.',
    },
    {
      question: 'How much does a WhatsApp CRM cost in Nigeria?',
      answer: 'WhatsApp CRM pricing in Nigeria ranges from ₦30,000 to ₦250,000+ per month depending on features and contact volume. Most platforms charge a monthly subscription plus WhatsApp API conversation fees (₦30-150 per conversation depending on type). Be aware of hidden costs: some platforms charge per agent, per message, or have expensive onboarding fees.',
    },
    {
      question: 'Do I need the WhatsApp Business API to use a WhatsApp CRM?',
      answer: 'Yes, legitimate WhatsApp CRMs connect through the official WhatsApp Business API, which requires a verified business, a dedicated phone number, and a Business Solution Provider (BSP). Avoid any platform that claims to work without the API — they are using unofficial methods that can get your number permanently banned by WhatsApp.',
    },
    {
      question: 'Can a WhatsApp CRM help me manage customer debts and payments?',
      answer: 'Most WhatsApp CRMs only handle messaging. The M4E Business Growth Engine is unique in combining WhatsApp CRM with financial tools — debt tracking, invoice generation, payment reminders, and customer trust scoring based on payment history. This is particularly valuable for Nigerian businesses where credit sales and outstanding debts are common.',
    },
  ],

  'business-technology-review-reveals': [
    {
      question: 'What is a business technology review and what does it cover?',
      answer: 'A business technology review is a comprehensive assessment of how your business uses technology — from WhatsApp and social media to payment systems and customer data management. It examines your communication channels, customer data practices, sales processes, marketing tools, and operational workflows to identify where you are losing customers, revenue, and efficiency.',
    },
    {
      question: 'How long does a business technology review take?',
      answer: 'A thorough business technology review typically takes 2-3 hours of your time spread across an initial interview and a follow-up presentation. The analysis itself takes 3-5 business days. You receive a detailed report showing exactly where your business is losing money and specific recommendations for improvement, prioritised by impact and ease of implementation.',
    },
    {
      question: 'Is a business technology review worth it for a small Nigerian business?',
      answer: 'Absolutely. Small businesses often benefit the most because they have the most to gain from simple improvements. Common findings include: customer data trapped on personal phones (fixable in days), missed follow-ups costing ₦500K+ monthly (fixable with automation), and manual processes consuming 10+ hours weekly (fixable with the right tools). The review pays for itself many times over.',
    },
    {
      question: 'What surprises do business owners typically discover during a technology review?',
      answer: 'The most common surprises are: how much revenue is lost through missed WhatsApp messages (usually 20-40% of enquiries), how vulnerable their customer data is to staff departure, how much time is wasted on manual tasks that could be automated, and how their competitors are using technology they did not know existed. Most owners underestimate their losses by 3-5x.',
    },
  ],

  'whatsapp-intelligence-nigerian-real-estate': [
    {
      question: 'How can real estate companies in Nigeria use WhatsApp CRM to track leads?',
      answer: `A WhatsApp CRM transforms your real estate sales pipeline by automatically capturing every enquiry, tagging leads by property interest and budget range, tracking conversation history across your entire team, and sending automated follow-ups. Instead of leads getting lost in individual agents' phones, every prospect is tracked from first enquiry to closing with full visibility for management.`,
    },
    {
      question: 'What is WhatsApp intelligence and how does it apply to Nigerian real estate?',
      answer: 'WhatsApp intelligence means extracting actionable business insights from your WhatsApp conversations using AI. For real estate, this includes: identifying serious buyers from tyre-kickers based on conversation patterns, detecting price sensitivity, tracking which properties generate the most enquiries, and predicting which leads are most likely to close — all from conversations your agents are already having.',
    },
    {
      question: 'How do I prevent real estate agents from taking my client list when they leave?',
      answer: 'Use a centralised WhatsApp CRM where all client conversations happen through a shared business number, not personal phones. Every lead, conversation, viewing schedule, and negotiation is logged centrally. When an agent leaves, their clients and conversation history stay with your company. This is the single most important technology investment for Nigerian real estate firms.',
    },
    {
      question: 'Can WhatsApp CRM help with property viewing scheduling in Nigeria?',
      answer: 'Yes. A WhatsApp CRM can automate viewing scheduling by sending available time slots, confirming appointments, sending reminders 24 hours before, and following up after viewings — all through WhatsApp. This reduces no-shows by 40-60% and frees your agents to focus on selling rather than administrative coordination.',
    },
    {
      question: 'What ROI can Nigerian real estate companies expect from WhatsApp CRM?',
      answer: 'Nigerian real estate companies typically see 3-5x ROI within the first quarter. The gains come from: recovering 20-30% of previously lost leads, reducing response time from hours to minutes (critical in competitive markets), automating follow-ups that agents forget, and retaining client relationships when staff change. For a firm closing ₦50M monthly, even a 10% improvement means ₦5M additional revenue.',
    },
  ],

  'whatsapp-business-api-nigeria': [
    {
      question: 'How much does WhatsApp Business API cost in Nigeria?',
      answer: 'WhatsApp Business API costs in Nigeria include: BSP platform fees (₦30,000-₦250,000/month), conversation fees from Meta (marketing: ~₦100-150/conversation, utility: ~₦30-50, service: free for first 1,000/month, authentication: ~₦20-30), and setup fees (₦0-₦500,000 depending on provider). Total monthly cost for a typical Nigerian business ranges from ₦50,000 to ₦400,000.',
    },
    {
      question: 'What documents do I need to set up WhatsApp Business API in Nigeria?',
      answer: 'You need: a registered business (CAC certificate), a Meta Business Manager account with verified business, a dedicated phone number not currently on WhatsApp, a business website or Facebook page, and a display name that matches your business registration. The verification process takes 3-14 business days depending on your documentation.',
    },
    {
      question: 'What is a WhatsApp Business Solution Provider (BSP) and do I need one?',
      answer: 'A BSP is a company authorised by Meta to provide access to the WhatsApp Business API. You need one because Meta does not offer direct API access to individual businesses. BSPs provide the technical infrastructure, message templates, and management tools. Popular BSPs serving Nigeria include 360dialog, Gupshup, and Twilio. Some WhatsApp CRMs like the M4E Business Growth Engine include BSP access in their pricing.',
    },
    {
      question: 'Can I migrate my existing WhatsApp Business number to the API?',
      answer: 'Yes, you can migrate your existing WhatsApp Business app number to the API, but the process requires careful planning. You will lose access to the WhatsApp Business app on that number permanently. All existing chats will be inaccessible (back them up first). The migration takes 24-48 hours. Alternatively, you can use a new number for the API and keep your existing number on the app during transition.',
    },
    {
      question: 'What are WhatsApp message templates and why do they need approval?',
      answer: 'Message templates are pre-approved message formats required for initiating conversations with customers outside the 24-hour service window. Meta reviews every template to prevent spam. Templates can include text, images, documents, videos, and interactive buttons. Approval typically takes 1-24 hours. Nigerian businesses should prepare templates in English and optionally Pidgin for better engagement.',
    },
  ],

  'ai-conversations-revenue-nigeria': [
    {
      question: 'How can AI help Nigerian businesses make more money from WhatsApp conversations?',
      answer: 'AI analyses your WhatsApp conversations to extract business intelligence you would otherwise miss: customer sentiment, purchase intent signals, product preferences, price sensitivity, and complaint patterns. This intelligence helps you respond faster to hot leads, identify at-risk customers before they leave, personalise offers based on conversation history, and automate routine responses so your team focuses on high-value interactions.',
    },
    {
      question: 'Does AI understand Nigerian Pidgin English in WhatsApp messages?',
      answer: 'Most global AI tools struggle with Nigerian Pidgin, Yoruba-English code-switching, and Nigerian business slang. The M4E Business Growth Engine is specifically trained on Nigerian communication patterns — it understands "how far", "abeg", "wahala", price negotiations in Nigerian style, and the nuances of Nigerian business conversations that generic AI tools miss entirely.',
    },
    {
      question: 'What is sentiment analysis and why does it matter for Nigerian businesses?',
      answer: 'Sentiment analysis uses AI to detect whether a customer is happy, frustrated, or neutral based on their messages. For Nigerian businesses, this means automatically flagging unhappy customers before they leave, identifying your most enthusiastic customers for referral programmes, and tracking how customer satisfaction changes over time. A customer who sends "this thing no good at all" gets flagged for immediate attention.',
    },
    {
      question: 'Can AI really transcribe Nigerian voice notes accurately?',
      answer: 'Standard transcription tools achieve 60-70% accuracy on Nigerian English voice notes. The M4E Business Growth Engine uses AI specifically tuned for Nigerian accents and speech patterns, achieving 85-95% accuracy. It also extracts action items from voice notes — so when a customer says "I need 50 bags of rice delivered to Lekki by Friday", the system creates a task with quantity, product, location, and deadline.',
    },
  ],

  'true-cost-free-whatsapp-business': [
    {
      question: 'Is WhatsApp Business really free or are there hidden costs?',
      answer: 'The WhatsApp Business app itself is free to download and use. However, the true cost includes: staff time spent on manual tasks (₦200K-₦500K/month equivalent), lost revenue from missed messages and forgotten follow-ups (typically 20-40% of enquiries), customer data vulnerability when staff leave, and the opportunity cost of not having analytics, automation, or team collaboration features.',
    },
    {
      question: 'How do I calculate what free WhatsApp Business is costing my business?',
      answer: 'Calculate these five costs: (1) Staff hours spent on repetitive WhatsApp tasks × hourly rate, (2) Number of missed/late responses × average order value, (3) Customers lost when staff left × lifetime customer value, (4) Hours spent on manual reporting × hourly rate, (5) Revenue from campaigns you cannot run without automation. Most Nigerian businesses discover the "free" app costs ₦500K-₦2M monthly in hidden losses.',
    },
    {
      question: 'When should a Nigerian business upgrade from free WhatsApp Business to a paid solution?',
      answer: 'Upgrade when you experience any of these: more than 50 messages per day, more than one person needs to respond to customers, you have lost customers because of slow responses, a staff member has left and taken customer contacts, you want to run marketing campaigns, or you need to track which conversations lead to sales. If even one applies, the free app is already costing you more than a paid solution would.',
    },
    {
      question: 'What features am I missing by using the free WhatsApp Business app?',
      answer: 'The free app lacks: team inbox (multiple agents on one number), automated responses beyond basic away messages, customer profiles with purchase history, campaign management and scheduling, analytics and reporting, CRM integration, chatbot capabilities, message templates for outbound campaigns, and API access for custom integrations. These are not luxuries — they are essential tools for any business handling more than 30 customer conversations daily.',
    },
  ],

  'marketing-agency-retention-problem': [
    {
      question: `Why can't my marketing agency fix my customer retention problem?`,
      answer: 'Marketing agencies specialise in acquiring new customers through advertising, content, and campaigns. Customer retention requires different capabilities: CRM systems, automated follow-ups, customer data management, loyalty programmes, and operational workflows. Most agencies do not offer these services because they require technology infrastructure, not just creative skills. You need a growth partner, not just an ad agency.',
    },
    {
      question: 'What is the difference between customer acquisition and customer retention?',
      answer: 'Customer acquisition brings new people to your business through advertising, SEO, and marketing campaigns. Customer retention keeps existing customers coming back through excellent service, follow-ups, loyalty programmes, and relationship management. Acquisition costs 5-7x more than retention, yet most Nigerian businesses spend 90% of their marketing budget on acquisition and almost nothing on retention.',
    },
    {
      question: 'How do I know if I have a retention problem or an acquisition problem?',
      answer: 'Check these metrics: If you get plenty of first-time customers but few repeat buyers, you have a retention problem. If your customer list keeps growing but revenue stays flat, you have a retention problem. If customers buy once and disappear, you have a retention problem. If you struggle to get any customers at all, that is an acquisition problem. Most established Nigerian businesses have retention problems they mistake for acquisition problems.',
    },
    {
      question: 'What tools do I need to fix customer retention in my Nigerian business?',
      answer: 'You need three things: (1) A CRM system that tracks every customer interaction and purchase history, (2) Automated follow-up sequences that re-engage customers at the right time, and (3) A loyalty or rewards programme that incentivises repeat purchases. The M4E Business Growth Engine combines all three with WhatsApp integration, making it possible to manage retention through the channel Nigerian customers actually use.',
    },
  ],

  'whatsapp-crm-pricing-nigeria': [
    {
      question: 'How much does a WhatsApp CRM cost per month in naira?',
      answer: 'WhatsApp CRM monthly costs in Nigeria range from ₦30,000 for basic plans to ₦250,000+ for enterprise solutions. The M4E Business Growth Engine starts at ₦50,000/month (Starter), ₦120,000/month (Professional), and ₦250,000/month (Business). These prices include the platform, WhatsApp API access, and all features — unlike competitors who charge separately for each component.',
    },
    {
      question: 'What hidden costs should I watch for when choosing a WhatsApp CRM in Nigeria?',
      answer: 'Watch for: per-agent fees (₦10,000-₦30,000 per additional user), WhatsApp conversation fees billed separately, onboarding/setup fees (₦100,000-₦500,000), message template fees, API overage charges, data export fees, and annual price increases. Always ask for the total cost of ownership including all fees for your expected usage volume, not just the advertised starting price.',
    },
    {
      question: 'Is it cheaper to use a global WhatsApp CRM or a Nigerian one?',
      answer: 'Global platforms like Respond.io and WATI price in US dollars, meaning your costs fluctuate with the exchange rate. A $99/month plan that cost ₦75,000 in 2024 now costs ₦150,000+ at current rates. Nigerian-priced platforms like the M4E Business Growth Engine offer naira pricing stability. Additionally, Nigerian platforms typically include local payment methods, Nigerian phone format support, and Pidgin language capabilities at no extra cost.',
    },
    {
      question: 'What is the best value WhatsApp CRM for a Nigerian SME with 1,000-5,000 customers?',
      answer: 'For 1,000-5,000 customers, you need a mid-tier plan with team inbox, automation, and campaign features. The best value depends on your priorities: if you need financial tools (debt tracking, invoicing), the M4E Professional plan at ₦120,000/month is unmatched. If you only need messaging, WATI or Go4WhatsUp offer basic plans from ₦50,000-₦80,000/month but lack Nigerian-specific features.',
    },
  ],

  '200-messages-to-growth-system': [
    {
      question: 'How do I manage 200+ WhatsApp messages per day without losing customers?',
      answer: 'You need three things: (1) A shared team inbox so multiple staff can respond from one business number, (2) Automated responses for common questions (pricing, location, hours) that handle 40-60% of messages instantly, and (3) A tagging and priority system that ensures high-value enquiries get human attention first. This combination lets a team of 2-3 handle what previously overwhelmed 5-6 people.',
    },
    {
      question: 'What does a WhatsApp business growth system look like for a Nigerian company?',
      answer: 'A complete growth system includes: centralised inbox (all conversations in one place), customer profiles (purchase history, preferences, communication log), automated workflows (welcome messages, follow-ups, reminders), campaign engine (promotions, reactivation, seasonal offers), analytics dashboard (response times, conversion rates, revenue tracking), and financial tools (invoicing, debt tracking). The M4E Business Growth Engine provides all of these in one platform.',
    },
    {
      question: 'How long does it take to transform chaotic WhatsApp into an organised system?',
      answer: 'The technical setup takes 1-2 weeks: importing contacts, configuring automated responses, setting up team access, and creating message templates. The cultural shift takes 4-6 weeks as your team adapts to new workflows. Most businesses see measurable improvement within 30 days — faster response times, fewer missed messages, and better customer satisfaction scores.',
    },
    {
      question: 'Can I keep my existing WhatsApp number when moving to a growth system?',
      answer: 'Yes, in most cases you can migrate your existing WhatsApp Business number to the API-based system. However, you will lose access to the WhatsApp Business app on that number. We recommend a transition period where you run both numbers simultaneously, gradually moving customers to the new system. This ensures zero disruption to your business during the changeover.',
    },
  ],

  'whatsapp-crm-social-media-nigeria': [
    {
      question: 'How do I connect my social media leads to WhatsApp CRM in Nigeria?',
      answer: 'Use click-to-WhatsApp ads on Facebook and Instagram that send prospects directly to your WhatsApp Business API number. The CRM automatically captures these leads with their source (which ad, which platform), assigns them to your sales team, and triggers a welcome sequence. You can also add WhatsApp links to your Instagram bio, Facebook page, and all social media posts.',
    },
    {
      question: 'Should Nigerian businesses focus on social media or WhatsApp for customer engagement?',
      answer: 'Both, but for different purposes. Social media (Instagram, Facebook, TikTok) is for discovery — helping new people find your business. WhatsApp is for conversion and retention — turning interested prospects into paying customers and keeping them coming back. The businesses that grow fastest use social media to attract attention and WhatsApp to close sales and build relationships.',
    },
    {
      question: 'What is click-to-WhatsApp advertising and how does it work in Nigeria?',
      answer: 'Click-to-WhatsApp ads are Facebook and Instagram ads with a "Send WhatsApp Message" button instead of a website link. When someone clicks, it opens a WhatsApp conversation with your business. These ads are highly effective in Nigeria because customers prefer WhatsApp over filling out website forms. They typically achieve 3-5x higher conversion rates than website landing page ads for Nigerian businesses.',
    },
    {
      question: 'How do I track which social media posts generate WhatsApp sales?',
      answer: 'Use UTM parameters in your WhatsApp links (wa.me/234XXXXXXXXXX?text=FROM_INSTAGRAM_POST_123) so your CRM can track which social media content drives conversations. A WhatsApp CRM like the M4E Business Growth Engine automatically tags incoming conversations by source, letting you see exactly which posts, ads, and platforms generate the most revenue — not just clicks.',
    },
  ],
}
