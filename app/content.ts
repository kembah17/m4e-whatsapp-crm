// =============================================================================
// Marketing4Effect — Centralized Content File
// =============================================================================
// All visible text on the website lives here.
// Edit text below to update the site. Do NOT change the key names.
// =============================================================================

export const content = {
  // ===========================================================================
  // META / SEO
  // ===========================================================================
  meta: {
    siteTitle: 'Marketing4Effect — WhatsApp Customer Intelligence Platform for Nigerian Businesses',
    titleTemplate: '%s | Marketing4Effect',
    siteDescription:
      'We turn your WhatsApp conversations, voice notes, and customer data into actionable intelligence that grows revenue. Pidgin-aware sentiment analysis, voice note transcription, customer trust scoring, and AI-powered business insights — built for how Nigerian businesses actually communicate.',
    keywords: [
      'WhatsApp CRM Nigeria',
      'WhatsApp customer intelligence Nigeria',
      'voice note transcription business Nigeria',
      'Pidgin AI customer service',
      'customer reactivation Nigeria',
      'WhatsApp business platform Lagos',
      'Marketing4Effect',
    ],
    ogTitle: 'Marketing4Effect — WhatsApp Customer Intelligence Platform for Nigerian Businesses',
    ogDescription:
      'We turn your WhatsApp conversations, voice notes, and customer data into actionable intelligence that grows revenue. Pidgin-aware AI, voice note transcription, and customer trust scoring — built for Nigerian businesses.',
    ogLocale: 'en_NG',
  },

  // ===========================================================================
  // NAVIGATION
  // ===========================================================================
  nav: {
    links: [
      { href: '/', label: 'Home' },
      { href: '/platform', label: 'Platform' },
      { href: '/packages', label: 'Packages' },
      { href: '/pricing#pricing-cards', label: 'Pricing' },
      { href: '/getting-started', label: 'Getting Started' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact Us' },
    ],
    cta: 'Get Your Free Business Technology Review',
    logoAlt: 'Marketing4Effect Logo',
    logoLine1: 'Marketing',
    logoLine2: 'Effect',
    logoNumber: '4',
  },

  // ===========================================================================
  // HOMEPAGE
  // ===========================================================================
  home: {
    hero: {
      headlineLine1: 'Your {WhatsApp} Knows',
      headlineLine2: 'Who Will Buy.',
      headlineLine3: `Your Business Doesn't?`,
      headlineLine4: 'We Change That.',
      subtitle: 'We turn your WhatsApp conversations, voice notes, and customer data into intelligence that finds and keeps more customers, runs your business more smoothly, and grows revenue — without needing a technology team.',
      subtitleLine2: 'We assess your business, build the right intelligence systems, and run them for you.',
      ctaPrimary: 'Get Your Free Business Technology Review',
      ctaSecondary: 'See How This Works',
      imageAlt: 'African business professionals in modern office',
      // trustIndicators removed per user request (golden text above hero title)
      trustIndicators: [] as readonly string[],
      badges: [
        { label: 'Know What Your Customers Really Think' },
        { label: 'Every Voice Note, Read and Acted On' },
        { label: 'Understands Pidgin. Built for Nigeria.' },
        { label: 'Your Money, Stock & Customers — One Screen' },
      ],
    },

    bridge: {
      stat: '96.5%',
      statLabel: 'of Nigerian internet users are on WhatsApp',
      statSource: 'Business of Apps, 2026',
      description: 'Every conversation contains business intelligence — orders, complaints, buying signals, frustrations. Most businesses never capture it.',
      pivotalQuestion: 'How much does your business know about what your customers think, feel, or will likely do?',
    },


    poweredBy: {
      sectionLabel: 'Our Technology',
      headline: 'Built on Technology',
      headlineHighlight: 'We Created',
      description:
        'Other WhatsApp tools help you send messages. We help you run your business. The M4E Business Growth Engine pulls intelligence from six domains — conversations, voice notes, payments, inventory, customer trust, and sentiment — and connects them into a single picture of your business that no single-domain tool ever could.',
      cards: [
        {
          title: 'Never Miss a Customer Message Again',
          description:
            'One inbox for every WhatsApp conversation. Your team sees every message, every voice note, every opportunity — with AI that reads sentiment and flags what needs attention before you lose the sale.',
          href: '/platform/features/whatsapp-inbox',
        },
        {
          title: 'See Who Owes You. Send Invoices From WhatsApp.',
          description:
            'Debt book, invoicing, inventory tracking, and automated payment reminders — built into the same platform that manages your customers. No more juggling spreadsheets, notebooks, and separate apps.',
          href: '/platform/features/financial-tools',
        },
        {
          title: 'Customers Get Answers at 2am. You Sleep.',
          description:
            'An intelligent chatbot that understands Pidgin English, detects urgency, handles enquiries around the clock, and escalates to your team when a conversation needs human attention. Your customers never wait.',
          href: '/platform/features/ai-chatbot',
        },
        {
          title: 'Six Data Domains. One Dashboard.',
          description:
            'Most CRMs show you campaign metrics. We pull intelligence from conversations, voice notes, payments, inventory, trust scores, and sentiment — then connect them. You see why sales dropped, which customers deserve credit, and what your team is missing. Wide-breadth analytics that no single-domain tool can match.',
          href: '/platform/features/analytics',
        },
      ],
      cta: 'Explore the Platform',
      ctaHref: '/platform',
      differentiators: [
        'A unique WhatsApp platform with built-in Pidgin-aware sentiment analysis — a capability that single-domain WhatsApp tools cannot replicate',
        'Unique voice note intelligence: every WhatsApp voice note is transcribed, action items extracted, and logged to the customer record automatically',
        'Unique customer trust scoring built from conversation patterns and payment history — so you know who deserves credit before you extend it',
        'Cross-domain business intelligence: conversations, payments, inventory, trust scores, voice notes, and sentiment feed into one unified view — no other WhatsApp CRM connects these six data sources',
      ],
      badges: [
        'No technology team needed — we build, configure, and manage everything',
        'One of the most practical AI integrations built specifically for Nigerian businesses',
      ],
    },

    features: {
      sectionLabel: 'The Problem We Solve',
      headline: `Running a Business Shouldn't Be`,
      headlineHighlight: 'This Hard',
      description:
        'You started your business to serve customers and build something meaningful. But somewhere along the way, the operations became overwhelming — and the technology that should help feels like another problem to solve.',
      cards: [
        {
          title: 'Your Customers Are Slipping Away',
          description:
            `Past customers who trusted you haven't heard from you in months. Meanwhile, you're spending money finding strangers. The right system brings them back automatically.`,
        },
        {
          title: 'Your Operations Run on WhatsApp and Hope',
          description:
            `Invoices in chat threads. Stock counts in your head. Customer debts in a notebook — and the average Nigerian business has 15–25% of its revenue sitting in unpaid invoices. Fifty voice notes you haven't listened to — each one potentially containing an order, a complaint, or an opportunity. Your business data is trapped in conversations no one has time to read.`,
        },
        {
          title: 'Too Many Tools. None of Them Talk to Each Other.',
          description:
            'You have a CRM that does not know about your invoices. An accounting app that does not know your customers. A WhatsApp full of orders no one tracks. One platform that connects conversations, money, stock, and customers changes everything.',
        },
        {
          title: 'Every Month Starts From Zero?',
          description:
            'Without the right systems, every month is a fresh hustle. The right technology creates a compounding effect — each satisfied customer funds and attracts the next one. Your cost per customer drops, not rises.',
        },
      ],
    },


    conversationIntelligence: {
      sectionLabel: 'Conversation Intelligence',
      headline: 'Your Conversations Hold',
      headlineHighlight: 'the Answers',
      description:
        'Every WhatsApp message your business sends and receives contains business intelligence — orders, complaints, opportunities, buying signals, and feedback. Every voice note holds action items no one has time to transcribe. Every payment, every invoice, every inventory change adds context. Our AI reads all of it, connects it, and turns it into insights that tell you exactly what is happening in your business and what to do next.',
      features: [
        {
          title: 'Every Message Becomes Data',
          description:
            'A customer sends "I need 5 cartons of the red one by Friday, and please check my last invoice — I think I was overcharged." Our AI reads that message and extracts: one order (5 cartons, red variant, Friday deadline), one complaint (invoice dispute), and one action item (verify invoice). This happens automatically for every message and every voice note, in English and Pidgin.',
          stat: '6',
          statLabel: 'data domains connected',
        },
        {
          title: 'Six Domains Feed One Picture',
          description:
            'Most CRMs track messages. We connect six data domains: conversations (what customers say), voice notes (what they record), payments (who pays and when), inventory (what you have in stock), trust scores (who you can rely on), and sentiment (how customers feel). When these connect, you see patterns no single-domain tool can show you.',
          stat: 'Wide',
          statLabel: 'breadth analytics',
        },
        {
          title: 'Insights You Can Act On',
          description:
            `The system does not just collect data — it tells you what to do. "Customer Adebayo ordered 4 times this month, always pays within 24 hours, trust score 94 — recommend extending credit terms." Or: "Tuesday sales dropped 23%, three customers mentioned delivery delays in voice notes." Intelligence from conversations, payments, and sentiment combined into one recommendation. The system doesn't just report what happened — it predicts what's coming. "Customer Adebayo's reorder is 5 days overdue based on buying pattern — flag for follow-up." Or: "3 customers mentioned delivery delays this week — predict churn risk elevated."`,
          stat: 'AI',
          statLabel: 'powered recommendations',
        },
      ],
      pidginShowcase: {
        title: 'See How Conversations Become Business Intelligence',
        examples: [
          {
            message: 'Oga, this thing wey una deliver, e no correct at all. Na wa o. I no go recommend una again.',
            sentiment: 'Negative',
            sentimentColor: 'red',
            detected: 'Complaint — Product Quality Issue',
            action: 'Escalate to customer service immediately',
            urgency: 'High',
          },
          {
            message: 'God bless you, the goods don land. You try well well. I go tell my people about una.',
            sentiment: 'Positive',
            sentimentColor: 'green',
            detected: 'Satisfaction — Delivery Confirmation',
            action: 'Trigger review request sequence',
            urgency: 'Low',
          },
          {
            message: 'Abeg, I wan order that thing wey I buy last month. How much e be now? Make una give me better price.',
            sentiment: 'Neutral',
            sentimentColor: 'amber',
            detected: 'Purchase Intent — Repeat Customer',
            action: 'Route to sales with loyalty discount',
            urgency: 'Medium',
          },
        ],
      },
      cta: 'See the Full Intelligence Suite & Wide-Breadth Analytics',
      ctaHref: '/platform/features/intelligence-suite',
    },

    escalation: {
      sectionLabel: 'Beyond Messages',
      headline: 'But We Go',
      headlineHighlight: 'Much Further',
      description: 'Most WhatsApp tools stop at messages. We extend intelligence into your entire operations.',
      capabilities: [
        { title: 'Inventory That Catches Theft', description: 'Multi-tier stock tracking across locations. The system flags discrepancies before they become losses — because in Nigeria, shrinkage is not just a retail problem.' },
        { title: 'Invoicing From the Same Platform', description: 'Generate and send invoices directly from WhatsApp conversations. Track who has paid, who owes, and automate reminders — no more chasing payments manually.' },
        { title: 'Debt Book That Protects Your Cash', description: 'The average Nigerian business has 15–25% of revenue in unpaid invoices. Our debt tracking system scores customer reliability and tells your team exactly who deserves credit.' },
        { title: 'Trust Scores That Guide Decisions', description: 'Built from payment history, conversation patterns, and order behaviour — so your team knows exactly who deserves priority, credit, or attention before extending it.' },
      ],
    },

    howItWorks: {
      sectionLabel: 'How We Transform Your Business',
      headline: 'Three Steps From Where You Are',
      headlineHighlight: 'to Where You Want to Be',
      description:
        `Each phase builds on the last. We start with what you already have, fix what's broken, and build the systems that make growth automatic.`,
      phases: [
        {
          number: '01',
          title: 'Unlock Revenue You Already Earned',
          package: 'Customer Reactivation Package',
          price: 'From ₦2,000,000',
          description:
            'We start with what you already have — your existing customers and your daily operations. We set up your Business Growth Engine, import your customer database, configure your invoicing and debt book, set up inventory tracking, and reactivate dormant relationships. Your business operations start running on a proper system from day one — and revenue starts before any advertising spend.',
        },
        {
          number: '02',
          title: 'Build Your Digital Foundation',
          package: 'Online Presence Package',
          price: 'From ₦3,500,000',
          description:
            'With revenue flowing and operations running on proper systems, we build the digital infrastructure that makes your business visible and credible — brand identity, a website that converts visitors into customers, a support desk for customer issues, and automated systems that capture and nurture leads while your Business Growth Engine handles the daily operations.',
        },
        {
          number: '03',
          title: `Scale What's Working`,
          package: 'Growth Engine Package',
          price: 'From ₦5,000,000',
          description:
            'Now we scale. Targeted campaigns powered by real customer testimonials, AI-powered WhatsApp conversations that qualify leads automatically, operational pipelines that track every order and project, and a 5-stage system that attracts, captures, nurtures, closes, and expands — with your finances, inventory, and customer relationships all managed in one place.',
        },
      ],
      pricingNote: 'All three phases together: Complete Programme from ₦9,000,000. Need strategic guidance first? Unicorn Programme from ₦3,000,000.',
      cta: 'Explore Our Packages',
    },

    belief: {
      statement: 'Satisfied customers create conditions for new customers.',
      elaboration: 'This is the belief our entire platform is built on. When your existing customers are genuinely satisfied — when they pay on time, refer their friends, and come back for more — your cost of acquiring new customers drops. The system compounds. Each month builds on the last.',
    },

    testimonials: {
      sectionLabel: 'Our Approach',
      headline: 'Built On A',
      headlineHighlight: 'Different Premise',
      items: [
        {
          name: 'Running Your Business Without Systems',
          role: 'The Way Most Businesses Operate',
          quote:
            'Invoices in WhatsApp chats. Customer debts in a notebook. Stock counts from memory. Marketing campaigns that stop working when the budget runs out. Every month starts from zero.',
          rating: 2,
        },
        {
          name: 'Running Your Business With the Right Technology',
          role: 'How Marketing4Effect Works',
          quote:
            'A WhatsApp-first cross-domain intelligence platform that connects your conversations, payments, inventory, and customer trust into one unified view — then turns every interaction into growth. Each satisfied customer funds the campaigns that bring the next one. The system gets stronger every month.',
          rating: 5,
        },
        {
          name: 'The Difference',
          role: 'Why It Matters',
          quote:
            'One approach treats technology as an expense. The other treats it as infrastructure that compounds. After three months, the business running on systems outperforms the one running on effort — and the gap widens every month.',
          rating: 5,
        },
      ],
    },

    objections: {
      sectionLabel: 'Common Concerns',
      headline: 'Questions You Might',
      headlineHighlight: 'Be Asking',
      items: [
        { question: 'Do I need a technology team?', answer: 'No. We build, configure, and manage the entire infrastructure. Your team uses it — we maintain it.' },
        { question: 'What about my existing customer data?', answer: 'We provide easy data transfer processes in multiple formats. Your contacts, invoices, and history come with you.' },
        { question: 'Is this just another CRM I will not use?', answer: 'This is not a tool you log into occasionally. It runs inside WhatsApp — where your business already operates. Your team does not need to learn a new system.' },
        { question: 'What if it does not work for my industry?', answer: 'We have built configurations for retail, restaurants, real estate, professional services, healthcare, agriculture, manufacturing, hotels, and more. If your business uses WhatsApp, this works.' },
      ],
    },

    positioning: {
      sectionLabel: 'Where We Fit',
      headline: 'Not a CRM. Not a Marketing Agency.',
      headlineHighlight: 'Something Different.',
      description: 'If you consider Artificial Intelligence a useful tool to help grow your business, this is one of the most practical AI integrations built specifically for Nigerian businesses.',
      comparisons: [
        { category: 'Generic CRMs', limitation: 'Track contacts but do not understand WhatsApp, voice notes, or Pidgin', mfeDifference: 'Built WhatsApp-first with Pidgin-aware AI that reads every message and voice note' },
        { category: 'WhatsApp Marketing Tools', limitation: 'Send broadcasts but do not connect to your invoices, inventory, or debt book', mfeDifference: 'Six data domains connected: conversations, voice notes, payments, inventory, trust scores, sentiment' },
        { category: 'Marketing Agencies', limitation: 'Run campaigns but leave when the budget ends', mfeDifference: 'Build systems that compound — each satisfied customer funds the campaigns that bring the next one' },
      ],
    },

    video: {
      sectionLabel: 'See It In Action',
      headline: 'Watch How It',
      headlineHighlight: 'All Comes Together',
      description: 'A 90-second overview of how the Business Growth Engine transforms your WhatsApp conversations into business intelligence and growth.',
      placeholder: true,
    },

    cta: {
      badge: 'Start With A Call',
      headline: 'Curious How This Would Work',
      headlineHighlight: 'For Your Business?',
      description:
        'We will walk you through exactly how technology can help your specific business grow. No pitch deck. No pressure. Just a clear, honest review of what is possible.',
      ctaPrimary: 'Get Your Free Business Technology Review',
    },
  },

  // ===========================================================================
  // PACKAGES PAGE
  // ===========================================================================
  packages: {
    hero: {
      badge: 'Our Packages',
      headline: 'Business Systems That',
      headlineHighlight: 'Compound Over Time',
      description:
        'Three packages. Each one valuable on its own. Together, they create a complete business system — customer growth, operations, and finances — that compounds over time, where every satisfied customer helps fund the next.',
    },

    phases: [
      {
        number: '01',
        title: 'Customer Reactivation',
        subtitle: 'Revenue Before Ad Spend',
        description:
          'Most businesses sit on a database of past customers who already trust them — and never contact them again. We change that. We set up your Business Growth Engine with invoicing, debt tracking, and customer management, then reactivate dormant relationships, build a structured proof collection system, and create a referral programme that makes every happy customer your best salesperson. The revenue this generates funds everything that follows.',
        deliverables: [
          'Business Growth Engine setup with your branding and configuration',
          'Customer database audit, consolidation, and CRM import',
          'Invoice system and debt book configuration',
          'Dormant customer reactivation — revenue from your existing database',
          'Satisfaction screening before review requests',
          'Structured review and testimonial collection',
          'Referral programme design and activation',
          'WhatsApp and email outreach sequences',
          'Monthly performance measurement and reporting',
        ],
        whatYouGet: 'What You Receive',
        pricingLink: 'See pricing for this package',
      },
      {
        number: '02',
        title: 'Online Presence',
        subtitle: 'Build What Converts',
        description:
          'With revenue flowing and your operations running on proper systems, we build the digital infrastructure to capture and convert the attention you are now generating. Deep market intelligence, a complete brand identity, a website engineered for conversion, a support desk for customer issues, inventory management, and automated systems that turn visitors into customers while you sleep.',
        deliverables: [
          'Customer research and buyer profiles',
          'Competitor analysis with gap identification',
          'Complete brand identity — colours, typography, voice, logo direction, brand guide',
          'Conversion-engineered website design and build',
          'Search engine and local listing configuration',
          'Lead capture system with intelligent forms',
          'Support desk setup for customer issue tracking',
          'Inventory management configuration (if applicable)',
          'Automated email nurture sequence',
          'Analytics and conversion tracking — fully configured',
        ],
        whatYouGet: 'What You Receive',
        pricingLink: 'See pricing for this package',
      },
      {
        number: '03',
        title: 'Growth Engine',
        subtitle: 'Install Your Revenue System',
        description:
          'Now we install the full growth engine. A 5-stage automated system that attracts new prospects through targeted ads, captures them into your WhatsApp CRM, nurtures them with personalised sequences, closes sales through your pipeline, and turns happy customers into referrers. Your operational pipeline tracks every order and project, while business intelligence reports keep you informed on campaigns, revenue, debts, and inventory — unified place.',
        deliverables: [
          '5-stage automated revenue funnel setup and configuration',
          'Industry-specific operational pipeline for your business type',
          'AI-powered WhatsApp chatbot with your business knowledge',
          'Automated nurture and follow-up sequences',
          'Sales pipeline with deal tracking and forecasting',
          'Customer lookalike audience targeting on Meta',
          'Financial and operational reporting delivered to your WhatsApp',
          'Real-time business dashboard — campaigns, revenue, inventory, and debts',
          'Quarterly strategic review and system refinement',
        ],
        whatYouGet: 'What You Receive',
        pricingLink: 'See pricing for this package',
      },
    ],

    cta: {
      headline: 'Ready To See What Technology Can Do For Your Business?',
      description:
        'Book a free business technology review and we will show you exactly how the right systems would work for your specific business and market.',
      ctaPrimary: 'Get Your Free Business Technology Review',
      ctaSecondary: 'View Pricing',
    },
  },

  // ===========================================================================
  // PRICING PAGE
  // ===========================================================================
  pricing: {
    hero: {
      badge: 'Pricing',
      headline: 'An Investment That',
      headlineHighlight: 'Pays For Itself',
      description:
        'Start with the package that makes the biggest immediate difference. Customer growth, operations, and finances — powered by conversation intelligence. Every naira tracked. Every outcome measured. No hidden costs.',
    },

    individualPhases: {
      sectionLabel: 'Individual Packages',
      headline: 'Start Where It Matters Most',
      tiers: [
        {
          phase: 'Package 1',
          title: 'Customer Reactivation',
          price: '₦2,000,000',
          description:
            'Turn your existing customer database into immediate revenue — at zero ad cost. We reactivate dormant relationships, collect structured proof from satisfied buyers, and build a referral system that compounds. This is where most businesses should start.',
          features: [
            'Business Growth Engine setup and configuration',
            'Customer database audit, consolidation, and CRM import',
            'Invoice system and debt book setup',
            'Dormant customer reactivation sequences',
            'Satisfaction screening before review requests',
            'Structured review and testimonial collection',
            'Referral programme design and activation',
            'WhatsApp and email outreach sequences',
            'Monthly performance measurement and reporting',
          ],
          expandedFeatures: [
            'RFM segmentation with tailored strategies per customer segment',
            'Custom WhatsApp chatbot for automated customer interactions',
            'Dedicated CRM dashboard for real-time campaign tracking',
            'Invoice generation and WhatsApp delivery with payment tracking',
            'Debt book with automated payment reminders',
            'Easy contact import via WhatsApp, file upload, photo OCR, or Google Sheets — up to 100,000 contacts per day',
            'Satisfaction-gated review system — only happy customers are asked for reviews',
            'Automated follow-up sequences with time-based and behaviour triggers',
            'NDPR-compliant data handling — your customer data is encrypted, portable, and never shared',
          ],
          popular: false,
          cta: 'Start Here',
        },
        {
          phase: 'Package 2',
          title: 'Online Presence',
          price: '₦3,500,000',
          description:
            'Market intelligence, complete brand identity, and a conversion-engineered website with lead capture, nurture sequences, and full analytics. The digital infrastructure that turns attention into revenue.',
          features: [
            'Customer research and buyer profiles',
            'Competitor analysis with gap identification',
            'Complete brand identity — colours, typography, voice, logo, brand guide',
            'Conversion-engineered website design and build',
            'Search engine and local listing configuration',
            'Lead capture system with intelligent forms',
            'Support desk setup for customer issue tracking',
            'Inventory management configuration',
            'Automated email nurture sequence',
            'Analytics and conversion tracking — fully configured',
          ],
          expandedFeatures: [
            'Mobile-responsive design optimised for Nigerian internet speeds',
            'Social media profile optimisation and consistency',
            'Detailed buyer personas with purchase behaviour mapping',
            'Competitive gap analysis with actionable recommendations',
            'Full brand guide document — colours, typography, voice, usage rules',
            'Support desk with SLA tracking and ticket categories',
            'Inventory alerts for low stock and reorder points',
            'NDPR-compliant privacy policy and cookie consent built into your website',
          ],
          popular: true,
          popularLabel: 'Most Popular',
          cta: 'Build Your Presence',
        },
        {
          phase: 'Package 3',
          title: 'Growth Engine',
          price: '₦5,000,000',
          description:
            'A 5-stage automated revenue system — attract prospects, capture them into WhatsApp, nurture with AI-powered messages, close sales automatically, and turn buyers into referrers. Includes industry-specific setup, AI chatbot, and performance reports delivered to your WhatsApp. Ad spend is a separate, transparently managed budget.',
          features: [
            '5-stage automated revenue system (Attract → Capture → Nurture → Close → Expand)',
            'Industry-specific operational pipeline for your business type',
            'AI-powered WhatsApp chatbot trained on your business',
            'Sales pipeline with deal tracking and forecasting',
            'Automated nurture sequences and follow-up campaigns',
            'Customer lookalike audience targeting',
            'Business intelligence reports delivered to your WhatsApp — campaigns, revenue, debts, inventory',
            'Real-time dashboard with alerts and recommendations',
            'Social media content engine',
            'Quarterly strategic review and system refinement',
          ],
          expandedFeatures: [
            'Customer mood monitoring with automatic escalation',
            'Transparent ad spend reporting — every naira tracked',
            'Abandoned cart recovery and purchase reminders',
            'Automated referral and review collection loop',
            'Custom Industry Wizard for non-standard business types',
            'Financial reporting — revenue trends, outstanding debts, payment patterns',
            'Operational pipeline tracking for orders, projects, or service delivery',
            'Full NDPR compliance — consent-based messaging, encrypted data, customer data rights honoured',
          ],
          popular: false,
          cta: 'Scale Your Growth',
        },
      ],
      footnote: `WhatsApp Business API messaging costs are billed separately at Meta's standard rates. We manage the integration — you only pay for messages sent.`,
    },

    fullEngagement: {
      badge: 'Complete System',
      title: 'The Complete Programme',
      subtitle: 'All Three Packages + Continuous Optimisation',
      price: '₦9,000,000',
      description:
        'Everything in Packages 1, 2, and 3 delivered as one continuous programme over four months. The complete technology-powered growth system, built and optimised from day one. After delivery, transition seamlessly into a monthly retainer to keep compounding results. Ad spend is a separate, transparently managed budget.',
      featuresHeading: 'Everything Included',
      features: [
        'Complete Business Growth Engine setup — CRM, invoicing, debt book, inventory, support desk',
        'Customer reactivation — fully activated from day one',
        'Complete market intelligence and brand architecture',
        'Full digital infrastructure and conversion systems',
        '5-stage automated revenue system — attract, capture, nurture, close, expand',
        'Industry-specific operational pipeline for your business type',
        'Sales pipeline with deal tracking and forecasting',
        'Continuous four-month engagement',
        'Monthly campaign management and optimisation',
        'Ongoing strategic content creation',
        'Search visibility improvements',
        'Conversion rate testing and refinement',
        'Business intelligence reporting — campaigns, finances, operations',
        'Quarterly strategic reviews',
        'Direct founder communication throughout',
      ],
      cta: 'Get Your Free Business Technology Review',
    },

    unicorn: {
      badge: 'By Application Only',
      title: 'The Unicorn Programme',
      subtitle: 'For Businesses We Believe In',
      price: '₦3,000,000',
      share: '+ 10–20% of growth we create together',
      description:
        'We invest our expertise alongside your business. A one-time engagement fee plus a share of the measurable growth we generate. We only accept businesses where we see genuine, significant potential.',
      whatYouGetHeading: 'What You Receive',
      features: [
        'Complete Business Growth Engine — CRM, invoicing, debt book, inventory, and operations',
        'Full digital infrastructure and conversion systems',
        '5-stage automated revenue system with industry-specific setup',
        'Operational pipeline and sales pipeline configuration',
        'Monthly growth management and optimisation',
        'Revenue-aligned model — we grow when you grow',
        'Quarterly performance reviews',
      ],
      whoQualifiesHeading: 'Who We Accept',
      criteria: [
        'Demonstrated capacity for significant growth',
        'Willingness to share revenue data transparently',
        'Four-month minimum commitment',
        'Additional criteria assessed during conversation',
      ],
      cta: 'Apply for the Unicorn Programme',
    },

    retainer: {
      badge: 'After Your Package',
      title: 'Monthly Retainer',
      subtitle: 'Keep the System Running and Growing',
      description:
        'Once your package is delivered and results are proven, continue with monthly optimisation. We manage your campaigns, refresh creative, collect new reviews, and compound your results month after month.',
      tiers: [
        {
          name: 'Maintain',
          price: '₦150,000',
          period: '/month',
          description: 'Keep your reactivation system running smoothly — CRM dashboard access, automated outreach monitoring, satisfaction tracking, monthly performance reports, and quarterly strategy reviews.',
          bestFor: 'Package 1 clients',
        },
        {
          name: 'Grow',
          price: '₦350,000',
          period: '/month',
          description: 'Active campaign optimisation, chatbot flow updates, new ad creative, conversion testing, automated follow-up refinement, and monthly strategy sessions.',
          bestFor: 'Package 2-3 clients',
        },
        {
          name: 'Scale',
          price: '₦750,000',
          period: '/month',
          description: 'Full campaign management, advanced chatbot customisation, weekly creative refresh, A/B testing, competitor monitoring, priority support, and a dedicated account manager.',
          bestFor: 'Full Programme clients',
        },
      ],
      note: 'Retainer pricing begins after package delivery. Minimum 3-month commitment.',
      cta: 'Discuss After Package Delivery',
    },

    cta: {
      headline: 'Not Sure Where To Start?',
      description:
        'Book a free business technology review. We will assess where your business stands today and recommend the package that would create the most immediate value — no obligation, no pressure.',
      ctaPrimary: 'Get Your Free Business Technology Review',
    },
  },

  // ===========================================================================
  // ABOUT PAGE
  // ===========================================================================
  about: {
    hero: {
      badge: 'About Us',
      headline: 'Forging an Effective',
      headlineHighlight: 'Marketing Strategy',
      description:
        'After retiring from the Navy as a marine engineer in December 2021, my passion for ICT and applying technology to problem solving led me to finding ways of helping businesses grow. We discovered that technical jargon and over-hyped buzzwords frustrate businesses when shopping for internet marketing services. In a very competitive economic environment, we saw the need to facilitate business growth in a more relatable way — curated to the peculiar needs of Nigerian businesses. We crafted our services into 3 sequentially supporting packages that solve core business needs: retaining existing customers, streamlining daily operations and finances, building a compelling online presence, and maximizing sales through automated systems. Each package builds on the last, creating a logical, measurable path to growth. Welcome to Marketing Effect!',
    },

    founder: {
      sectionLabel: 'Our Story',
      avatarAlt: 'Founder of Marketing4Effect',
      floatingBadge: 'Marketing for Effect',
      headline: '',
      headlineHighlight: '',
      paragraphs: [
        'Most business growth strategies make a simple but expensive assumption: you must continuously pay to find new customers, and each one costs as much as the last. That is linear growth — spend more, get proportionally more customers.',
        'Our strategy is based on the belief that \"<b><em>satisfied customers naturally attract new ones</em></b>\". It starts with reactivating existing customers — generating revenue at minimal advertising cost. That revenue helps to fund digital infrastructure and campaigns that attract new customers, making growth more practical. Newer customers are themselves turned into satisfied customers, feeding the next cycle. The system gets stronger — and better — with each turn.',
        'Our 3 curated service packages — Customer Reactivation, Online Presence, and Growth Engine — stand on their own, but together, they build what we call the \"growth loop\" — a growth system with compounding effects. Our Growth Engine uses an automated 5-stage funnel powered by AI, connecting your digital infrastructure to WhatsApp, to keep this cycle running with minimal manual effort. Our Unicorn Programme, specially designed for promising start-ups and projects, is a fine-tuned derivative of the same strategy.',
        'To deliver on this vision, we built our own technology — the M4E Business Growth Engine. A WhatsApp-first platform that goes beyond marketing: it monitors your finances with a built-in debt book and invoice system, tracks inventory, scores customer trust from payment and conversation history, runs loyalty and referral programmes, transcribes every voice note into searchable text with action items, analyzes customer sentiment even in Pidgin English, runs a chatbot, scans receipts, and delivers AI-powered business insights and recommendations from your data. It is designed from the ground up for how Nigerian businesses actually operate, and is also available as a standalone tool for businesses of moderate size.',
        'We are eager to help your business experience compounding growth using technology in harmonious synergy with business.',
      ],
      ctaText: 'Start a call',
    },

    milestones: [
      { number: '4', label: 'Integrated System Components' },
      { number: '52', label: 'Specialised Business Growth Capabilities' },
      { number: '60', label: 'Days to First Measurable Results' },
      { number: '0', label: 'Naira Spent Before Strategy Is Set' },
    ],

    values: {
      sectionLabel: 'What We Stand For',
      headline: 'Principles That Shape',
      headlineHighlight: 'Everything We Build',
      description:
        'These are not aspirations. They are constraints we impose on ourselves with every engagement.',
      items: [
        {
          title: 'Clarity Over Complexity',
          description:
            'We explain everything in plain language. No jargon, no acronyms, no confusing dashboards. Whether it is your marketing campaigns, your invoices, or your inventory — you always know what we are doing, why we are doing it, and whether it is working.',
        },
        {
          title: 'Outcomes You Can Measure',
          description:
            'Every naira is tracked — in your campaigns, your invoices, and your debt book. Every campaign is measured against specific outcomes. You see exactly what is working, what is not, and what we are doing about it.',
        },
        {
          title: 'Systems, Not Dependency',
          description:
            'We build business infrastructure that your business owns — customer growth systems, financial tools, customer data, and operational processes. If you ever leave, everything goes with you. We earn your continued business by delivering results, not by holding assets hostage.',
        },
        {
          title: 'Precision Over Volume',
          description:
            'We built our own M4E Business Growth Engine — a WhatsApp-first platform with wide-breadth analytics that pulls intelligence from six data domains: conversations, voice notes, payments, inventory, customer trust, and sentiment. This cross-domain intelligence delivers faster, more precise, and more reliable outcomes than traditional approaches. Not because technology is impressive — because connecting all your business data in one place produces better decisions for your investment.',
        },
      ],
    },

    whyUs: {
      sectionLabel: 'Why Choose Marketing4Effect',
      headline: 'A Different Kind of',
      headlineHighlight: 'Growth Partner',
      paragraphs: [
        'Most businesses struggle with scattered operations, lost customers, and growth efforts that do not compound. We solve all three. We build and operate technology systems — WhatsApp CRM, invoicing, debt tracking, inventory management, AI automation, customer intelligence, and digital presence — that help your business acquire customers, keep them, and grow revenue. The systems compound over time, and automated tools keep the engine running even when you are not watching.',
        'Our packages are structured as focused sprints with clear deliverables and measurable outcomes. We believe that if we cannot demonstrate value within a defined timeframe, we have not earned the right to ask for more of your time or money.',
      ],
      differentiators: [
        {
          title: 'Reports You Actually Understand',
          description:
            'Monthly reports written in plain language covering campaigns, revenue, outstanding debts, and inventory. No vanity metrics. No jargon. Just what happened across your entire business, what it means, and what we are doing next.',
        },
        {
          title: 'You Own Everything',
          description:
            'Your website, your accounts, your data, your systems. Everything we build belongs to you. If you ever leave, it all goes with you. No lock-in. No hostage-taking.',
        },
        {
          title: 'Earn Your Business Every Month',
          description:
            'Focused packages with clear outcomes — customer growth, operations, and finances all improving together. Stay with us because the system is compounding, not because you are locked into a contract. Results are the only retention strategy we use.',
        },
        {
          title: 'Proprietary Technology',
          description:
            'We built the tools we use. Our Business Growth Engine is not rented from a third party — it is a WhatsApp-first Business Growth Engine designed specifically for Nigerian businesses, with Artificial Intelligence automation, financial management, inventory tracking, customer trust scoring that solves the Nigerian credit challenge by analysing payment history and conversation patterns, loyalty programmes, and local payment integration.',
        },
      ],
    },

    cta: {
      avatarAlt: 'Founder of Marketing4Effect',
      headline: 'Curious Whether This Applies To Your Business?',
      description:
        'No pitch. No pressure. Just an honest conversation about where your business stands — customer growth, operations, and finances — and how the right technology could help your business grow.',
      ctaPrimary: 'Get Your Free Business Technology Review',
    },
  },

  // ===========================================================================
  // CONTACT PAGE
  // ===========================================================================
  contact: {
    hero: {
      badge: 'Start Here',
      headline: 'Let Us Explore What Is',
      headlineHighlight: 'Possible For Your Business',
      description:
        'Tell us about your business and what you are looking to achieve. We will come back with an honest assessment — not a sales pitch.',
    },

    sidebar: {
      contactInfoHeading: 'Reach Us Directly',
      contactItems: [
        {
          label: 'Email',
          value: 'info@marketing4effect.com',
          href: 'mailto:info@marketing4effect.com',
        },
        {
          label: 'Phone',
          value: '+234 815 716 7093',
          href: 'tel:+2348157167093',
        },
        {
          label: 'Location',
          value: 'Abuja, Nigeria',
          href: null,
        },
        {
          label: 'Response Time',
          value: 'Within 24 hours',
          href: null,
        },
      ],
      whyReachOutHeading: 'What to expect',
      reasons: [
        'An honest assessment — not a sales pitch',
        'A clear recommendation tailored to your situation',
        'Transparent investment — no hidden costs',
        'Plain language throughout — no jargon, ever',
      ],
    },

    form: {
      heading: 'Tell us about your business',
      subheading:
        'Share what you are working on and we will come back with a clear, honest assessment.',
      nameLabel: 'Your Name *',
      namePlaceholder: 'John Doe',
      emailLabel: 'Email Address *',
      emailPlaceholder: 'john@company.com',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+234 815 716 7093',
      companyLabel: 'Company Name',
      companyPlaceholder: 'Your Company Ltd',
      budgetLabel: 'Investment Range',
      budgetDefault: 'Select a range',
      budgetOptions: [
        { value: 'under-1m', label: 'Under ₦1,000,000' },
        { value: '1m-3m', label: '₦1,000,000 – ₦3,000,000' },
        { value: '3m-5m', label: '₦3,000,000 – ₦5,000,000' },
        { value: '5m-10m', label: '₦5,000,000 – ₦10,000,000' },
        { value: 'above-10m', label: 'Above ₦10,000,000' },
      ],
      messageLabel: 'Tell us about your business and what you are looking to achieve *',
      messagePlaceholder:
        'What does your business do? What would meaningful growth look like for you?',
      submitButton: 'Send Message',
      successTitle: 'Message Received',
      successMessage:
        'Thank you. We will review what you have shared and come back within 24 hours with an honest assessment and clear next step.',
    },

    cta: {
      headline: 'Prefer To Just Talk?',
      description:
        'Sometimes a conversation is easier. Call us directly or send a WhatsApp message and we will respond within a few hours.',
      ctaPrimary: 'Call Us Now',
      ctaSecondary: 'Send an Email',
      phoneHref: 'tel:+2348157167093',
      emailHref: 'mailto:info@marketing4effect.com',
    },
  },

  // ===========================================================================
  // INDIVIDUAL PACKAGE PAGES
  // ===========================================================================
  packagePages: {
    'customer-reactivation': {
      meta: {
        title: 'Customer Reactivation',
        description: 'Customer reactivation for Nigerian businesses. Recover dormant customers, build referral engines, and generate revenue at zero ad cost. 15-25% win-back rate.',
      },
      hero: {
        badge: 'Package 1',
        headline: 'Turn Your Dormant Customers Into',
        headlineHighlight: 'Immediate Revenue',
        description: 'Your existing customer database is your most valuable — and most neglected — business asset. We reactivate dormant relationships, collect structured proof from satisfied buyers, and build a referral system that compounds. Revenue starts before any advertising spend.',
        ctaPrimary: 'Get Your Free Business Technology Review',
        ctaSecondary: 'View Pricing',
        heroImage: '/images/website-active/packages-reactivation.jpg',
        heroImageAlt: 'Customer engagement and WhatsApp business communication',
      },
      problem: {
        sectionLabel: 'The Problem',
        headline: 'Your Best Customers Are',
        headlineHighlight: 'Already Forgotten',
        description: 'Most Nigerian businesses sit on thousands — sometimes millions — in dormant revenue. Past customers who already trust you, already know your quality, and would buy again if approached correctly.',
        cards: [
          { title: 'Silent Databases', description: 'Customer records collecting dust in spreadsheets, POS systems, and phone contacts. No systematic way to reach them.' },
          { title: 'Zero Social Proof', description: 'Happy customers exist but their satisfaction is invisible. No reviews, no testimonials, no referrals — just silence.' },
          { title: 'Starting From Zero', description: 'Every month you spend money finding new customers instead of reactivating the ones who already trust you. The most expensive customer is always the first one.' },
        ],
      },
      process: {
        sectionLabel: 'Our Process',
        headline: 'A Systematic Approach That',
        headlineHighlight: 'Delivers Revenue Fast',
        steps: [
          { number: '01', title: 'Database Audit & Consolidation', description: 'We gather your customer data from every source — POS, spreadsheets, phone contacts, social media — and build a clean, unified database.' },
          { number: '02', title: 'Intelligent Segmentation', description: 'We categorise customers by recency, frequency, and value. Each segment gets a tailored reactivation strategy.' },
          { number: '03', title: 'Personalised Outreach', description: 'Multi-channel campaigns via WhatsApp and email with personalised messages that feel human, not automated.' },
          { number: '04', title: 'Satisfaction Screening', description: 'Before asking for reviews, we check if customers are actually happy. Unhappy customers get service recovery. Happy ones enter the proof collection system.' },
          { number: '05', title: 'Proof & Referral Engine', description: 'Structured review collection, testimonial gathering, and a gamified referral programme that turns every satisfied customer into your best salesperson.' },
        ],
      },
      deliverables: {
        sectionLabel: 'What You Receive',
        headline: 'Complete Reactivation',
        headlineHighlight: 'Infrastructure',
        items: [
          'Business Growth Engine setup with your branding and configuration',
          'Customer database audit and consolidation from all sources',
          'Invoice system and debt book — create, send, and track payments via WhatsApp',
          'RFM segmentation with tailored strategies per segment',
          'Dormant customer reactivation sequences (WhatsApp + Email)',
          'Satisfaction screening system — route unhappy customers to recovery',
          'Structured Google review and testimonial collection',
          'Gamified referral programme with raffle incentives',
          'Custom WhatsApp chatbot for automated customer interactions',
          'Monthly performance reports — campaigns, revenue, and outstanding debts',
          'Dedicated business dashboard for real-time tracking',
        ],
      },
      technology: {
        sectionLabel: 'AI-Powered Campaign',
        headline: 'Intelligent Systems Working',
        headlineHighlight: 'Behind The Scenes',
        description: 'Your reactivation campaign is powered by purpose-built AI systems that automate outreach, personalise messages, track satisfaction, and generate actionable insights — so every customer interaction is strategic, not random.',
        capabilities: [
          { title: 'Smart Outreach Engine', description: 'AI-personalised WhatsApp and email sequences that adapt messaging based on customer segment, purchase history, and response patterns.' },
          { title: 'Financial Operations', description: 'Built-in invoicing, debt tracking, and automated payment reminders. Create invoices and send them via WhatsApp. Track who owes what and when payments are due.' },
          { title: 'Satisfaction Intelligence', description: 'Automated satisfaction screening before review requests. Unhappy customers get service recovery. Happy ones enter the proof collection system.' },
          { title: 'Real-Time Business Dashboard', description: 'Live dashboard tracking campaigns, revenue, outstanding debts, customer responses, and conversions. You see exactly what is happening across your entire business.' },
          { title: 'Automated Follow-Up Logic', description: 'Time-based and behaviour-triggered follow-ups for both marketing messages and payment reminders. The system never forgets.' },
        ],
      },
      results: {
        sectionLabel: 'Expected Results',
        headline: 'What Industry Research',
        headlineHighlight: 'Suggests You Can Expect',
        stats: [
          { value: '15-25%', label: 'Typical Dormant Customer Win-Back Rate' },
          { value: '₦0', label: 'Advertising Spend Required' },
          { value: '60-90 Days', label: 'To First Measurable Results' },
          { value: '3-5×', label: 'Typical ROI on Reactivation Investment' },
        ],
      },
      faq: {
        sectionLabel: 'Common Questions',
        headline: 'Frequently Asked',
        headlineHighlight: 'Questions',
        items: [
          { question: 'What if my customer data is messy or incomplete?', answer: 'That is completely normal. Our audit process is designed to work with imperfect data. We consolidate records from multiple sources, clean duplicates, and build a usable database even from scattered spreadsheets and phone contacts. Our CRM makes importing easy — you can send contacts via WhatsApp (up to 10,000 per session), upload CSV or Excel files, take a photo of your customer notebook (AI reads it automatically), or paste a Google Sheets link. No technical skills needed.' },
          { question: 'How do you contact my customers without annoying them?', answer: 'Every message is personalised and value-driven — not spammy. We use satisfaction screening to ensure we only ask happy customers for reviews. Unhappy customers receive service recovery instead. The tone is always professional and respectful.' },
          { question: 'What industries does this work for?', answer: 'Any business with past customers. We have templates optimised for retail, FMCG, healthcare, real estate, B2B services, hospitality, agriculture, and manufacturing. The Business Growth Engine adapts to your specific industry with operational pipelines, campaign templates, and customer management tools tailored to how your business works.' },
          { question: 'Do I need any technical setup?', answer: 'No. We handle everything — from data collection to CRM setup to campaign execution. You provide access to your customer data and we do the rest. You will have a dashboard to monitor progress in real time.' },
          { question: 'What happens after the reactivation campaign ends?', answer: 'The system keeps working. Your referral programme continues generating introductions, your review collection stays active, and your CRM retains all customer data. You can continue with our monthly retainer or manage independently.' },
          { question: 'How do I get my customer data into the CRM?', answer: 'We make it incredibly easy. You can send contacts directly via WhatsApp — just forward contact cards, send a photo of your customer list, or share a spreadsheet. Our AI reads handwritten lists automatically. You can also upload CSV, Excel, or vCard files through the web dashboard, or paste a Google Sheets link. Each method supports thousands of contacts at once, and you can import up to 100,000 contacts per day across multiple sessions.' },
        ],
      },
      cta: {
        headline: 'Ready To Unlock Revenue From Your',
        headlineHighlight: 'Existing Customers?',
        description: 'Book a business technology review and we will estimate the revenue hiding in your customer database. No obligation. No pressure.',
        ctaPrimary: 'Get Your Free Business Technology Review',
      },
    },

    'online-presence': {
      meta: {
        title: 'Online Presence',
        description: 'Online presence and business website for Nigerian companies. Brand identity, conversion-engineered design, SEO, lead capture, and analytics setup.',
      },
      hero: {
        badge: 'Package 2',
        headline: 'Build A Digital Presence That',
        headlineHighlight: 'Converts Visitors Into Customers',
        description: 'With revenue flowing and real customer proof in hand, we build the digital infrastructure to capture and convert the attention you are now generating. Deep market intelligence, a complete brand identity, and a website engineered for conversion.',
        ctaPrimary: 'Get Your Free Business Technology Review',
        ctaSecondary: 'View Pricing',
        heroImage: '/images/website-active/packages-online.jpg',
        heroImageAlt: 'Professional website design and digital presence',
      },
      problem: {
        sectionLabel: 'The Problem',
        headline: 'Your Online Presence Is',
        headlineHighlight: 'Costing You Customers',
        description: `In Nigeria's digital economy, your online presence is often the first — and sometimes only — impression potential customers get. Most businesses either have no website, or one that actively drives customers away.`,
        cards: [
          { title: 'Invisible Online', description: 'No website, outdated website, or a website that does not appear in search results. Potential customers cannot find you when they are ready to buy.' },
          { title: 'No Brand Identity', description: 'Inconsistent colours, fonts, and messaging across platforms. Your business looks different on Instagram, WhatsApp, and your website — if you have one.' },
          { title: 'Leaking Leads', description: 'Visitors arrive but leave without taking action. No lead capture, no follow-up sequences, no way to convert interest into revenue.' },
        ],
      },
      process: {
        sectionLabel: 'Our Process',
        headline: 'From Research To',
        headlineHighlight: 'Revenue-Ready Infrastructure',
        steps: [
          { number: '01', title: 'Market Intelligence', description: 'Deep research into your customers, competitors, and market. We build detailed buyer profiles and identify gaps your competitors are missing.' },
          { number: '02', title: 'Brand Architecture', description: 'Complete brand identity — colours, typography, voice, logo direction, and a comprehensive brand guide that ensures consistency everywhere.' },
          { number: '03', title: 'Conversion-Engineered Website', description: 'A website built not just to look good, but to convert visitors into leads and customers. Every element is designed with a purpose.' },
          { number: '04', title: 'Lead Capture & Nurture', description: 'Intelligent forms, automated email sequences, and follow-up systems that convert interest into revenue while you sleep.' },
          { number: '05', title: 'Search & Analytics', description: 'SEO configuration, local listing setup, and full analytics tracking so you know exactly where your customers come from and what they do.' },
        ],
      },
      deliverables: {
        sectionLabel: 'What You Receive',
        headline: 'Complete Digital',
        headlineHighlight: 'Infrastructure',
        items: [
          'Customer research and detailed buyer profiles',
          'Competitor analysis with gap identification',
          'Complete brand identity — colours, typography, voice, logo direction, brand guide',
          'Conversion-engineered website design and build',
          'Mobile-responsive design optimised for Nigerian internet speeds',
          'Search engine optimisation and local listing configuration',
          'Lead capture system with intelligent forms',
          'Support desk setup — ticket categories, SLA policies, and customer issue tracking',
          'Inventory management configuration with stock alerts and reorder points',
          'Automated email nurture sequences',
          'Analytics and conversion tracking — fully configured',
          'Social media profile optimisation and consistency',
        ],
      },
      results: {
        sectionLabel: 'Expected Results',
        headline: 'What Industry Research',
        headlineHighlight: 'Suggests You Can Expect',
        stats: [
          { value: 'Measurable', label: 'Increase in Online Enquiries' },
          { value: 'Higher', label: 'Lead Capture Rate' },
          { value: '24/7', label: 'Automated Lead Nurturing' },
          { value: 'Page 1', label: 'Local Search Visibility' },
        ],
      },
      faq: {
        sectionLabel: 'Common Questions',
        headline: 'Frequently Asked',
        headlineHighlight: 'Questions',
        items: [
          { question: 'I already have a website. Do I need a new one?', answer: 'Not necessarily. We audit your existing site first. If it can be optimised for conversions, we work with what you have. If it is fundamentally limiting your growth, we recommend a rebuild — but that decision is always yours.' },
          { question: 'How long does the full package take?', answer: 'Typically 6-8 weeks from research to launch. The research and brand phases take 2-3 weeks, website build takes 3-4 weeks, and final configuration and testing takes 1 week.' },
          { question: 'Will I own everything you build?', answer: 'Absolutely. Your website, your domain, your brand assets, your analytics accounts — everything belongs to you. If you ever leave, it all goes with you. We earn your continued business by delivering results, not by holding assets hostage.' },
          { question: 'Do I need Package 1 first?', answer: 'No — each package stands on its own. However, starting with Customer Reactivation means you have real revenue and genuine customer testimonials to power your online presence. The packages are designed to build on each other.' },
        ],
      },
      cta: {
        headline: 'Ready To Build A Digital Presence That',
        headlineHighlight: 'Actually Converts?',
        description: 'Book a business technology review and we will assess your current online presence and show you exactly what a conversion-engineered digital infrastructure would look like for your business.',
        ctaPrimary: 'Get Your Free Business Technology Review',
      },
    },

    'growth-engine': {
      meta: {
        title: 'Growth Engine',
        description: 'Marketing automation and growth engine for Nigerian businesses. AI-powered campaigns, WhatsApp CRM, ad management, and conversion optimisation.',
      },
      hero: {
        badge: 'Package 3',
        headline: 'Scale Your Business With',
        headlineHighlight: 'Campaigns That Compound',
        description: 'Targeted campaigns powered by real testimonials from your reactivated customers, strategic ad creative, campaign-specific landing pages, and continuous optimisation. Every naira of ad spend is funded by the revenue the first two packages already generated.',
        ctaPrimary: 'Get Your Free Business Technology Review',
        ctaSecondary: 'View Pricing',
        heroImage: '/images/website-active/packages-growth.jpg',
        heroImageAlt: 'Business growth and digital marketing strategy',
      },
      problem: {
        sectionLabel: 'The Problem',
        headline: 'Paid Advertising Without',
        headlineHighlight: 'Strategy Burns Money',
        description: 'Most Nigerian businesses jump straight to paid advertising without the foundation to make them work. The result? Wasted budget, disappointing returns, and the belief that digital marketing does not work.',
        cards: [
          { title: 'No Social Proof', description: 'Running ads without testimonials or reviews. Potential customers see your ad but find no evidence that anyone else trusts you.' },
          { title: 'No Conversion Infrastructure', description: 'Sending paid traffic to a homepage or WhatsApp number. No landing pages, no lead capture, no follow-up — just hope.' },
          { title: 'No Optimisation Loop', description: 'Set-and-forget campaigns that never improve. No A/B testing, no creative refresh, no data-driven decisions. The same underperforming ads run month after month.' },
        ],
      },
      process: {
        sectionLabel: 'Our Process',
        headline: 'Campaigns Built On',
        headlineHighlight: 'Proven Foundations',
        steps: [
          { number: '01', title: 'Campaign Strategy', description: 'We design campaigns around your real customer data, genuine testimonials, and proven messaging — not guesswork.' },
          { number: '02', title: 'Creative Production', description: 'Ad scripts, visual creatives, and video content produced at scale. Every piece is built on direct response frameworks and tested psychology.' },
          { number: '03', title: 'Conversion Pages', description: 'Campaign-specific landing pages engineered to convert. Each campaign gets its own optimised destination — not a generic homepage.' },
          { number: '04', title: 'Launch & Monitor', description: 'Campaigns go live with real-time monitoring. We track every naira spent and every result generated.' },
          { number: '05', title: 'Optimise & Scale', description: 'Continuous A/B testing, creative refresh, audience refinement, and budget reallocation. The system gets stronger every month.' },
        ],
      },
      deliverables: {
        sectionLabel: 'What You Receive',
        headline: 'Complete Growth',
        headlineHighlight: 'Engine',
        items: [
          'Targeted campaign development and management',
          'Ad creative production — scripts, visuals, video',
          'Campaign-specific conversion landing pages',
          'Sales pipeline with deal stages, tracking, and forecasting',
          'Industry-specific operational pipeline — track orders, projects, or service delivery',
          'Strategic content creation and distribution',
          'Customer success stories turned into campaign content',
          'Search visibility improvements and SEO content',
          'Conversion rate testing and refinement (A/B testing)',
          'Monthly business intelligence reporting — campaigns, revenue, operations, and finances',
          'Quarterly strategic review and system refinement',
          'Transparent ad spend reporting — every naira tracked',
        ],
      },
      results: {
        sectionLabel: 'Expected Results',
        headline: 'What Industry Research',
        headlineHighlight: 'Suggests You Can Expect',
        stats: [
          { value: 'Strong', label: 'Return on Every Naira Spent' },
          { value: 'Lower', label: 'Cost Per New Customer' },
          { value: 'Monthly', label: 'Creative Refresh Cycle' },
          { value: '∞', label: 'Compounding Returns Over Time' },
        ],
      },
      faq: {
        sectionLabel: 'Common Questions',
        headline: 'Frequently Asked',
        headlineHighlight: 'Questions',
        items: [
          { question: 'How much should I budget for ad spend?', answer: 'Ad spend is separate from our package fee and is transparently managed. We typically recommend starting with ₦200,000-500,000/month and scaling based on results. Every naira is tracked and reported.' },
          { question: 'Which platforms do you advertise on?', answer: 'We focus on where your customers actually are — typically Meta (Facebook/Instagram) and Google for Nigerian businesses. We can also run LinkedIn, Twitter/X, and TikTok campaigns depending on your audience.' },
          { question: 'Do I need Packages 1 and 2 first?', answer: 'Not strictly, but they make Package 3 dramatically more effective. Real testimonials from Package 1 and a conversion-engineered website from Package 2 mean your ad spend works harder from day one.' },
          { question: 'How quickly will I see results?', answer: 'Initial campaign data comes within the first week. Meaningful optimisation happens over 4-6 weeks as we gather enough data to make statistically significant improvements. By month 3, the system is typically compounding.' },
        ],
      },
      cta: {
        headline: 'Ready To Scale With Campaigns That',
        headlineHighlight: 'Actually Compound?',
        description: 'Book a business technology review and we will show you how a properly-founded growth engine would work for your specific business and market.',
        ctaPrimary: 'Get Your Free Business Technology Review',
      },
    },
  },

  // ===========================================================================
  // FOOTER
  // ===========================================================================
  footer: {
    brandName: 'Marketing4Effect',
    tagline:
      'WhatsApp Customer Intelligence Platform for established Nigerian businesses. We turn your customer conversations, voice notes, and business data into actionable intelligence that grows revenue. We assess your business, build the right systems, and run them for you.',
    servicesHeading: 'Our Packages',
    serviceLinks: [
      { label: 'Customer Reactivation', href: '/packages/customer-reactivation' },
      { label: 'Online Presence', href: '/packages/online-presence' },
      { label: 'Growth Engine', href: '/packages/growth-engine' },
      { label: 'CRM Platform', href: '/platform' },
      { label: 'Financial Tools', href: '/platform/features/financial-tools' },
      { label: 'Intelligence Suite', href: '/platform/features/intelligence-suite' },
      { label: 'Growth Tools', href: '/platform/features/growth-tools' },
      { label: 'Industries We Serve', href: '/industries' },
    ],
    companyHeading: 'Company',
    companyLinks: [
      { label: 'About', href: '/about' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Our Technology', href: '/platform' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Revenue Calculator', href: '/calculator' },
      { label: 'AI Visibility', href: '/ai-visibility' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact Us', href: '/contact' },
    ],
    contactHeading: 'Reach Us',
    email: {
      value: 'info@marketing4effect.com',
      href: 'mailto:info@marketing4effect.com',
    },
    phone: {
      value: '+234 815 716 7093',
      href: 'tel:+2348157167093',
    },
    location: 'Abuja, Nigeria',
    copyright: 'Marketing4Effect. All rights reserved.',
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },


  // ===========================================================================
  // BOOK A CALL PAGE
  // ===========================================================================
  book: {
    hero: {
      badge: 'Free Strategy Session',
      headline: "Let's Build Your",
      headlineHighlight: 'Growth Engine',
      description:
        'A 30-minute discovery call to map out how the right technology systems — customer growth, operations, and finances — would work for your specific business. No pitch. No pressure. Just strategy.',
      trustBadges: ['✓ No obligation', '✓ 100% free'],
    },
    whatToExpect: {
      sectionLabel: 'What To Expect',
      headline: 'Your 30 Minutes,',
      headlineHighlight: 'Fully Mapped Out',
      cards: [
        {
          icon: '🔍',
          title: 'Business Deep-Dive',
          description:
            "We'll understand your current situation, challenges, and goals",
        },
        {
          icon: '🗺️',
          title: 'Custom Strategy Map',
          description:
            "You'll get a tailored roadmap showing how to streamline your operations and reactivate dormant customers",
        },
        {
          icon: '💰',
          title: 'ROI Projection',
          description:
            "We'll estimate the revenue hiding in your existing customer database",
        },
      ],
    },
    calcomUsername: 'marketing4effect',
    cantFindTime: {
      headline: "Can't find a time that works?",
      options: [
        {
          label: 'Message us on WhatsApp',
          href: 'https://wa.me/2348157167093',
          type: 'whatsapp',
        },
        {
          label: 'Send us an email',
          href: 'mailto:info@marketing4effect.com',
          type: 'email',
        },
      ],
      contactFormText: 'Or use our',
      contactFormLink: 'contact form',
      contactFormHref: '/contact',
    },
    trustStrip: {
      headline: 'Built for Nigerian businesses ready to grow',
      stats: [
        { value: '30min', label: 'Call Duration' },
        { value: '₦0', label: 'Cost to You' },
        { value: '100%', label: 'Actionable Insights' },
      ],
    },
    fallback: {
      text: 'Prefer to send a message instead?',
      linkText: 'Use our contact form',
      linkHref: '/contact',
    },
  },

  // ===========================================================================
  // VOICE WIDGET
  // ===========================================================================
  voice: {
    panelTitle: 'Marketing4Effect',
    greeting: 'Hello. How can we help your business grow?',
    placeholder: 'Type a message...',
    listening: 'Listening...',
    thinking: 'Thinking...',
    speaking: 'Speaking...',
    ready: 'Click the mic to talk',
    error: 'Sorry, something went wrong. Please try again.',
    unsupported: 'Voice not supported in this browser. Use text instead.',
  },
} as const
