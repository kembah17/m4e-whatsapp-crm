export interface KBEntry {
  question: string
  answer: string
  category: 'general' | 'products' | 'pricing' | 'support' | 'policies' | 'hours'
  priority: number
  keywords: string[]
}

export interface IndustryKBTemplate {
  industry: string
  systemPrompt: string
  entries: KBEntry[]
}

// ── Industry Templates ─────────────────────────────────────────────────────

const RETAIL_KB: KBEntry[] = [
  {
    question: 'What are your business hours?',
    answer: 'We are open Monday to Saturday, 8am to 8pm, and Sunday 10am to 6pm. We may have extended hours during festive periods.',
    category: 'hours',
    priority: 1,
    keywords: ['hours', 'open', 'close', 'time', 'when'],
  },
  {
    question: 'Do you offer delivery?',
    answer: 'Yes, we offer delivery within Lagos and nationwide shipping. Delivery within Lagos typically takes 1-2 business days. Nationwide delivery takes 3-5 business days.',
    category: 'support',
    priority: 1,
    keywords: ['delivery', 'shipping', 'ship', 'deliver', 'send'],
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept bank transfers, card payments, USSD, and cash on delivery within Lagos. For online orders, we support Paystack and direct bank transfer.',
    category: 'pricing',
    priority: 1,
    keywords: ['payment', 'pay', 'transfer', 'card', 'cash'],
  },
  {
    question: 'What is your return policy?',
    answer: 'We accept returns within 7 days of purchase for items in original condition with receipt. Perishable goods and sale items are non-returnable.',
    category: 'policies',
    priority: 2,
    keywords: ['return', 'refund', 'exchange', 'policy'],
  },
  {
    question: 'Do you have a loyalty program?',
    answer: 'Yes! Our loyalty program rewards repeat customers with points on every purchase. Earn 1 point per ₦100 spent. Redeem points for discounts on future purchases.',
    category: 'general',
    priority: 3,
    keywords: ['loyalty', 'points', 'reward', 'discount', 'member'],
  },
  {
    question: 'Can I place a bulk order?',
    answer: 'Absolutely! We offer special pricing for bulk orders. Please send us the items and quantities you need, and we will provide a custom quote within 24 hours.',
    category: 'pricing',
    priority: 2,
    keywords: ['bulk', 'wholesale', 'large order', 'quantity'],
  },
  {
    question: 'How can I track my order?',
    answer: 'Once your order is dispatched, we will send you a tracking number via WhatsApp. You can also message us anytime to check your order status.',
    category: 'support',
    priority: 2,
    keywords: ['track', 'order', 'status', 'where', 'dispatch'],
  },
  {
    question: 'Do you have new arrivals?',
    answer: 'We get new stock regularly! Follow us on social media or ask to be added to our new arrivals broadcast list to get first access to new products.',
    category: 'products',
    priority: 3,
    keywords: ['new', 'arrival', 'latest', 'stock', 'fresh'],
  },
  {
    question: 'What brands do you carry?',
    answer: 'We carry a wide range of quality brands. Please let us know what specific product you are looking for and we will check availability for you.',
    category: 'products',
    priority: 3,
    keywords: ['brand', 'carry', 'stock', 'available'],
  },
  {
    question: 'Do you offer gift wrapping?',
    answer: 'Yes, we offer complimentary gift wrapping on request. Just let us know when placing your order and we will package it beautifully.',
    category: 'support',
    priority: 4,
    keywords: ['gift', 'wrap', 'present', 'package'],
  },
]

const RESTAURANT_KB: KBEntry[] = [
  {
    question: 'What are your opening hours?',
    answer: 'We are open Monday to Sunday. Lunch: 11am to 3pm. Dinner: 6pm to 10pm. Weekend brunch: 9am to 12pm.',
    category: 'hours',
    priority: 1,
    keywords: ['hours', 'open', 'close', 'time', 'when'],
  },
  {
    question: 'Can I make a reservation?',
    answer: 'Yes! You can reserve a table by sending us the date, time, and number of guests. We recommend booking at least 24 hours in advance for weekend dinners.',
    category: 'general',
    priority: 1,
    keywords: ['reservation', 'reserve', 'book', 'table', 'booking'],
  },
  {
    question: 'Do you offer delivery or takeaway?',
    answer: 'Yes, we offer both delivery and takeaway. Delivery is available within a 10km radius. Minimum order for delivery is ₦5,000. Takeaway orders are ready in 30-45 minutes.',
    category: 'support',
    priority: 1,
    keywords: ['delivery', 'takeaway', 'order', 'deliver'],
  },
  {
    question: 'What is on your menu?',
    answer: 'We serve a variety of Nigerian and continental dishes. Our specialties include jollof rice, grilled fish, pepper soup, and our signature small chops platter. Ask for our full menu!',
    category: 'products',
    priority: 1,
    keywords: ['menu', 'food', 'dish', 'eat', 'serve'],
  },
  {
    question: 'Do you cater for events?',
    answer: 'Yes! We offer catering services for events of all sizes — from intimate gatherings to large corporate events. Contact us with your event details for a custom quote.',
    category: 'products',
    priority: 2,
    keywords: ['cater', 'event', 'party', 'wedding', 'corporate'],
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept cash, bank transfers, POS card payments, and mobile payments. For delivery orders, payment is required before dispatch.',
    category: 'pricing',
    priority: 2,
    keywords: ['payment', 'pay', 'transfer', 'card', 'cash', 'POS'],
  },
  {
    question: 'Do you accommodate dietary requirements?',
    answer: 'Yes, we can accommodate most dietary requirements including vegetarian, vegan, and gluten-free options. Please inform us when ordering so our chef can prepare accordingly.',
    category: 'policies',
    priority: 3,
    keywords: ['dietary', 'vegetarian', 'vegan', 'allergy', 'gluten'],
  },
  {
    question: 'Do you have a private dining area?',
    answer: 'Yes, we have a private dining room that seats up to 20 guests. It is perfect for business meetings, birthday celebrations, and intimate gatherings. Booking required.',
    category: 'general',
    priority: 3,
    keywords: ['private', 'dining', 'room', 'meeting', 'celebration'],
  },
  {
    question: 'What is your price range?',
    answer: 'Our main courses range from ₦3,500 to ₦15,000. We also have affordable lunch specials starting from ₦2,500. Drinks and desserts are priced separately.',
    category: 'pricing',
    priority: 2,
    keywords: ['price', 'cost', 'how much', 'expensive', 'cheap', 'affordable'],
  },
  {
    question: 'Do you have parking?',
    answer: 'Yes, we have a secure parking lot that can accommodate up to 30 vehicles. Valet parking is available on Friday and Saturday evenings.',
    category: 'general',
    priority: 4,
    keywords: ['parking', 'park', 'car', 'valet'],
  },
]

const REAL_ESTATE_KB: KBEntry[] = [
  {
    question: 'What types of properties do you have?',
    answer: 'We have a wide range of properties including apartments, duplexes, detached houses, commercial spaces, and land. Available for sale and rent across major Nigerian cities.',
    category: 'products',
    priority: 1,
    keywords: ['property', 'house', 'apartment', 'land', 'rent', 'buy', 'sale'],
  },
  {
    question: 'What locations do you cover?',
    answer: 'We primarily cover Lagos (Lekki, Victoria Island, Ikoyi, Ajah, Ikeja), Abuja (Maitama, Wuse, Gwarinpa), and Port Harcourt. We are expanding to other cities.',
    category: 'general',
    priority: 1,
    keywords: ['location', 'area', 'where', 'Lagos', 'Abuja', 'Lekki'],
  },
  {
    question: 'How do I schedule a property viewing?',
    answer: 'Send us the property you are interested in and your preferred date and time. We will confirm the viewing within 2 hours. Viewings are available Monday to Saturday, 9am to 5pm.',
    category: 'support',
    priority: 1,
    keywords: ['viewing', 'visit', 'see', 'inspect', 'tour', 'schedule'],
  },
  {
    question: 'What documents do I need to rent or buy?',
    answer: 'For rentals: valid ID, proof of employment/income, and references. For purchases: valid ID, proof of funds, and your solicitor details. We guide you through the entire process.',
    category: 'policies',
    priority: 2,
    keywords: ['document', 'requirement', 'need', 'ID', 'proof'],
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes, we offer flexible payment plans on select properties. Spread your payments over 6 to 24 months. A minimum deposit of 30% is typically required.',
    category: 'pricing',
    priority: 2,
    keywords: ['payment plan', 'installment', 'spread', 'deposit', 'mortgage'],
  },
  {
    question: 'What are your service charges?',
    answer: 'Our agency fee is typically 10% of annual rent for rentals, or 5% of purchase price for sales. Legal and documentation fees are separate. We provide a full breakdown before commitment.',
    category: 'pricing',
    priority: 2,
    keywords: ['fee', 'charge', 'commission', 'agency', 'cost'],
  },
  {
    question: 'Do you handle property management?',
    answer: 'Yes, we offer full property management services including tenant screening, rent collection, maintenance coordination, and regular property inspections.',
    category: 'products',
    priority: 3,
    keywords: ['management', 'manage', 'tenant', 'maintenance', 'landlord'],
  },
  {
    question: 'Are your properties verified?',
    answer: 'All our listed properties are physically verified by our team. We confirm ownership documents, inspect the property condition, and validate all claims before listing.',
    category: 'policies',
    priority: 2,
    keywords: ['verified', 'genuine', 'legit', 'scam', 'trust', 'authentic'],
  },
  {
    question: 'What is the price range of your properties?',
    answer: 'Our properties range from ₦500,000/year for studio apartments to ₦150M+ for luxury homes. Commercial spaces vary by location and size. Tell us your budget and we will find options.',
    category: 'pricing',
    priority: 1,
    keywords: ['price', 'cost', 'budget', 'range', 'how much', 'affordable'],
  },
  {
    question: 'How long does the buying process take?',
    answer: 'The typical buying process takes 4-8 weeks from offer acceptance to completion. This includes due diligence, legal review, payment processing, and title transfer.',
    category: 'general',
    priority: 3,
    keywords: ['how long', 'process', 'timeline', 'duration', 'complete'],
  },
]

const PROFESSIONAL_SERVICES_KB: KBEntry[] = [
  {
    question: 'What services do you offer?',
    answer: 'We offer a comprehensive range of professional services tailored to businesses and individuals. Contact us with your specific needs and we will explain how we can help.',
    category: 'products',
    priority: 1,
    keywords: ['service', 'offer', 'provide', 'do', 'help'],
  },
  {
    question: 'How do I book a consultation?',
    answer: 'You can book a consultation by sending us your preferred date and time. Initial consultations are typically 30-45 minutes. We offer both in-person and virtual meetings.',
    category: 'support',
    priority: 1,
    keywords: ['consultation', 'book', 'appointment', 'meeting', 'schedule'],
  },
  {
    question: 'What are your fees?',
    answer: 'Our fees depend on the scope and complexity of the engagement. We offer transparent pricing with no hidden charges. Request a quote and we will provide a detailed breakdown.',
    category: 'pricing',
    priority: 1,
    keywords: ['fee', 'price', 'cost', 'charge', 'rate', 'how much'],
  },
  {
    question: 'What are your business hours?',
    answer: 'Our office hours are Monday to Friday, 9am to 5pm. We are available for urgent matters outside these hours by appointment.',
    category: 'hours',
    priority: 1,
    keywords: ['hours', 'open', 'available', 'time', 'when'],
  },
  {
    question: 'Do you offer virtual services?',
    answer: 'Yes, many of our services can be delivered virtually via video call, email, and our client portal. This is especially convenient for clients outside our immediate location.',
    category: 'support',
    priority: 2,
    keywords: ['virtual', 'online', 'remote', 'video', 'zoom'],
  },
  {
    question: 'What industries do you serve?',
    answer: 'We serve clients across multiple industries including technology, finance, healthcare, real estate, and manufacturing. Our team has deep expertise in the Nigerian business environment.',
    category: 'general',
    priority: 3,
    keywords: ['industry', 'sector', 'specialize', 'experience'],
  },
  {
    question: 'How do you handle confidentiality?',
    answer: 'Client confidentiality is paramount. All engagements are covered by our confidentiality agreement. We follow strict data protection protocols in line with NDPR requirements.',
    category: 'policies',
    priority: 2,
    keywords: ['confidential', 'privacy', 'data', 'secure', 'NDA'],
  },
  {
    question: 'Do you offer retainer packages?',
    answer: 'Yes, we offer monthly and quarterly retainer packages for ongoing support. Retainer clients enjoy priority response times and discounted rates.',
    category: 'pricing',
    priority: 3,
    keywords: ['retainer', 'package', 'ongoing', 'monthly', 'subscription'],
  },
]

const HEALTH_BEAUTY_KB: KBEntry[] = [
  {
    question: 'What services do you offer?',
    answer: 'We offer a full range of health and beauty services including skincare treatments, hair styling, massage therapy, manicure/pedicure, and wellness consultations.',
    category: 'products',
    priority: 1,
    keywords: ['service', 'offer', 'treatment', 'do'],
  },
  {
    question: 'How do I book an appointment?',
    answer: 'Send us your preferred service, date, and time via WhatsApp. We will confirm your appointment within 1 hour. Walk-ins are welcome but appointments are recommended.',
    category: 'support',
    priority: 1,
    keywords: ['book', 'appointment', 'schedule', 'reserve'],
  },
  {
    question: 'What are your prices?',
    answer: 'Our prices vary by service. Basic treatments start from ₦5,000. Premium packages range from ₦15,000 to ₦50,000. Ask for our full price list!',
    category: 'pricing',
    priority: 1,
    keywords: ['price', 'cost', 'how much', 'rate', 'fee'],
  },
  {
    question: 'What are your opening hours?',
    answer: 'We are open Monday to Saturday, 9am to 7pm. Sunday by appointment only. We offer extended hours on Thursdays until 9pm.',
    category: 'hours',
    priority: 1,
    keywords: ['hours', 'open', 'close', 'time', 'when'],
  },
  {
    question: 'Do you use quality products?',
    answer: 'We use only premium, dermatologically tested products from trusted brands. All our products are NAFDAC approved and suitable for African skin types.',
    category: 'products',
    priority: 2,
    keywords: ['product', 'brand', 'quality', 'safe', 'organic'],
  },
  {
    question: 'Do you offer packages or memberships?',
    answer: 'Yes! We have monthly membership plans starting from ₦25,000 that include discounted treatments, priority booking, and exclusive member perks.',
    category: 'pricing',
    priority: 2,
    keywords: ['package', 'membership', 'plan', 'subscribe', 'bundle'],
  },
  {
    question: 'Can I buy gift vouchers?',
    answer: 'Absolutely! Gift vouchers are available in any amount from ₦10,000. They make perfect gifts for birthdays, anniversaries, and special occasions.',
    category: 'products',
    priority: 3,
    keywords: ['gift', 'voucher', 'present', 'birthday'],
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Please give us at least 4 hours notice for cancellations. Late cancellations or no-shows may incur a 50% charge. We understand emergencies happen — just let us know.',
    category: 'policies',
    priority: 2,
    keywords: ['cancel', 'reschedule', 'policy', 'no-show'],
  },
  {
    question: 'Do you offer home services?',
    answer: 'Yes, we offer home service for select treatments including hair styling, makeup, and massage. Home service attracts an additional fee based on location.',
    category: 'support',
    priority: 3,
    keywords: ['home', 'mobile', 'come to me', 'house call'],
  },
]

const HOTEL_KB: KBEntry[] = [
  {
    question: 'How do I make a reservation?',
    answer: 'Send us your check-in date, check-out date, number of guests, and room preference. We will confirm availability and send you a booking confirmation within 1 hour.',
    category: 'general',
    priority: 1,
    keywords: ['reservation', 'book', 'room', 'stay', 'check-in'],
  },
  {
    question: 'What room types do you have?',
    answer: 'We offer Standard, Deluxe, Executive, and Suite rooms. All rooms include complimentary Wi-Fi, breakfast, and 24-hour room service. Suites include a living area and kitchenette.',
    category: 'products',
    priority: 1,
    keywords: ['room', 'type', 'suite', 'deluxe', 'standard'],
  },
  {
    question: 'What are your room rates?',
    answer: 'Standard rooms start from ₦25,000/night. Deluxe from ₦40,000. Executive from ₦60,000. Suites from ₦100,000. Corporate and long-stay rates available on request.',
    category: 'pricing',
    priority: 1,
    keywords: ['rate', 'price', 'cost', 'per night', 'how much'],
  },
  {
    question: 'What time is check-in and check-out?',
    answer: 'Check-in is from 2pm. Check-out is by 12 noon. Early check-in and late check-out can be arranged subject to availability (additional charges may apply).',
    category: 'hours',
    priority: 1,
    keywords: ['check-in', 'check-out', 'time', 'early', 'late'],
  },
  {
    question: 'Do you have event facilities?',
    answer: 'Yes, we have conference rooms and event halls that can accommodate 20 to 500 guests. Perfect for meetings, weddings, and corporate events. Event planning support available.',
    category: 'products',
    priority: 2,
    keywords: ['event', 'conference', 'hall', 'wedding', 'meeting'],
  },
  {
    question: 'What amenities do you offer?',
    answer: 'Our amenities include a swimming pool, fitness center, restaurant, bar, spa, business center, laundry service, airport shuttle, and 24-hour security with CCTV.',
    category: 'products',
    priority: 2,
    keywords: ['amenity', 'facility', 'pool', 'gym', 'spa', 'restaurant'],
  },
  {
    question: 'Do you offer airport pickup?',
    answer: 'Yes, we offer airport pickup and drop-off services. Lagos airport transfer is ₦15,000 one way. Please book at least 6 hours before your flight arrival.',
    category: 'support',
    priority: 2,
    keywords: ['airport', 'pickup', 'transfer', 'shuttle', 'transport'],
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Free cancellation up to 48 hours before check-in. Cancellations within 48 hours incur a one-night charge. No-shows are charged the full booking amount.',
    category: 'policies',
    priority: 2,
    keywords: ['cancel', 'cancellation', 'refund', 'policy'],
  },
]

const EDUCATION_KB: KBEntry[] = [
  {
    question: 'What programs do you offer?',
    answer: 'We offer a range of educational programs including professional certifications, skill development courses, tutoring, and corporate training. Programs are available in-person and online.',
    category: 'products',
    priority: 1,
    keywords: ['program', 'course', 'class', 'training', 'learn'],
  },
  {
    question: 'How do I enroll?',
    answer: 'Send us the program you are interested in and we will guide you through enrollment. You will need to complete a registration form and make payment to secure your spot.',
    category: 'support',
    priority: 1,
    keywords: ['enroll', 'register', 'sign up', 'join', 'apply'],
  },
  {
    question: 'What are your fees?',
    answer: 'Fees vary by program. Short courses start from ₦50,000. Professional certifications range from ₦150,000 to ₦500,000. Payment plans are available.',
    category: 'pricing',
    priority: 1,
    keywords: ['fee', 'cost', 'price', 'tuition', 'how much'],
  },
  {
    question: 'Do you offer online classes?',
    answer: 'Yes, most of our programs are available online via live virtual classes. You get the same quality instruction, materials, and certification as in-person students.',
    category: 'general',
    priority: 2,
    keywords: ['online', 'virtual', 'remote', 'distance', 'e-learning'],
  },
  {
    question: 'Do you issue certificates?',
    answer: 'Yes, all our programs come with certificates upon successful completion. Our certificates are recognized by industry bodies and employers across Nigeria.',
    category: 'products',
    priority: 2,
    keywords: ['certificate', 'certification', 'credential', 'accredited'],
  },
  {
    question: 'What are your class schedules?',
    answer: 'We offer weekday (9am-4pm), evening (6pm-9pm), and weekend (Saturday 9am-3pm) schedules. Choose the option that fits your availability.',
    category: 'hours',
    priority: 2,
    keywords: ['schedule', 'time', 'when', 'class', 'timetable'],
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes, we offer installment payment plans. Pay 60% upfront and the balance in 2 monthly installments. Corporate groups enjoy additional flexible arrangements.',
    category: 'pricing',
    priority: 2,
    keywords: ['payment plan', 'installment', 'pay', 'flexible'],
  },
  {
    question: 'Do you offer corporate training?',
    answer: 'Yes, we design custom corporate training programs for organizations. We can train your team at your premises or our facility. Request a proposal with your training needs.',
    category: 'products',
    priority: 3,
    keywords: ['corporate', 'company', 'team', 'staff', 'organization'],
  },
]

const AGRICULTURE_KB: KBEntry[] = [
  {
    question: 'What agricultural products do you sell?',
    answer: 'We supply a wide range of agricultural products including grains, tubers, livestock, poultry, fish, and processed farm products. We source directly from verified farms.',
    category: 'products',
    priority: 1,
    keywords: ['product', 'sell', 'supply', 'farm', 'crop', 'livestock'],
  },
  {
    question: 'Do you offer bulk supply?',
    answer: 'Yes, we specialize in bulk supply for businesses, restaurants, and institutions. Minimum order quantities apply. Contact us with your requirements for pricing.',
    category: 'pricing',
    priority: 1,
    keywords: ['bulk', 'wholesale', 'supply', 'large', 'quantity'],
  },
  {
    question: 'What areas do you deliver to?',
    answer: 'We deliver across Nigeria with hubs in Lagos, Abuja, Kano, and Port Harcourt. Delivery timelines depend on location and order size. Express delivery available for perishables.',
    category: 'support',
    priority: 1,
    keywords: ['delivery', 'deliver', 'ship', 'location', 'area'],
  },
  {
    question: 'How do you ensure product quality?',
    answer: 'All our products undergo quality checks at source and before dispatch. We maintain cold chain logistics for perishables and provide quality guarantees on all orders.',
    category: 'policies',
    priority: 2,
    keywords: ['quality', 'fresh', 'standard', 'check', 'guarantee'],
  },
  {
    question: 'Do you offer farming consultancy?',
    answer: 'Yes, we provide agricultural consultancy services including farm setup, crop selection, livestock management, and market access strategies for new and existing farmers.',
    category: 'products',
    priority: 3,
    keywords: ['consultancy', 'advice', 'farming', 'setup', 'start'],
  },
  {
    question: 'What are your payment terms?',
    answer: 'We accept bank transfers and mobile payments. For new customers, payment is required before dispatch. Established customers may qualify for 7-14 day credit terms.',
    category: 'pricing',
    priority: 2,
    keywords: ['payment', 'pay', 'credit', 'terms', 'transfer'],
  },
  {
    question: 'Do you supply to restaurants and hotels?',
    answer: 'Yes, we are a trusted supplier to restaurants, hotels, and catering companies. We offer scheduled weekly deliveries and dedicated account management for hospitality clients.',
    category: 'support',
    priority: 2,
    keywords: ['restaurant', 'hotel', 'catering', 'hospitality', 'supply'],
  },
  {
    question: 'What seasons are your products available?',
    answer: 'Most staple products are available year-round. Seasonal items like certain fruits and vegetables have specific harvest periods. We will advise on availability when you order.',
    category: 'products',
    priority: 3,
    keywords: ['season', 'available', 'harvest', 'when', 'year-round'],
  },
]

const LOGISTICS_KB: KBEntry[] = [
  {
    question: 'What logistics services do you offer?',
    answer: 'We offer courier delivery, freight forwarding, warehousing, last-mile delivery, and supply chain management. Both domestic and international services available.',
    category: 'products',
    priority: 1,
    keywords: ['service', 'offer', 'logistics', 'delivery', 'shipping'],
  },
  {
    question: 'How do I send a package?',
    answer: 'Send us the pickup address, delivery address, package size/weight, and preferred delivery speed. We will provide a quote and arrange pickup within 2 hours.',
    category: 'support',
    priority: 1,
    keywords: ['send', 'package', 'parcel', 'ship', 'courier'],
  },
  {
    question: 'What are your delivery rates?',
    answer: 'Rates depend on package size, weight, distance, and delivery speed. Within Lagos starts from ₦1,500. Interstate from ₦3,500. Get an instant quote by sharing your details.',
    category: 'pricing',
    priority: 1,
    keywords: ['rate', 'price', 'cost', 'how much', 'charge'],
  },
  {
    question: 'How can I track my shipment?',
    answer: 'We provide real-time tracking for all shipments. You will receive a tracking number via WhatsApp once your package is picked up. Message us anytime for status updates.',
    category: 'support',
    priority: 1,
    keywords: ['track', 'tracking', 'status', 'where', 'shipment'],
  },
  {
    question: 'What is your delivery timeline?',
    answer: 'Same-day delivery within Lagos. Next-day for interstate (major cities). 2-3 days for remote areas. Express and scheduled delivery options available.',
    category: 'general',
    priority: 2,
    keywords: ['timeline', 'how long', 'when', 'fast', 'express', 'duration'],
  },
  {
    question: 'Do you handle fragile items?',
    answer: 'Yes, we have special handling procedures for fragile items including custom packaging, careful handling labels, and insurance options. Additional charges apply.',
    category: 'policies',
    priority: 2,
    keywords: ['fragile', 'delicate', 'breakable', 'careful', 'insurance'],
  },
  {
    question: 'Do you offer warehousing?',
    answer: 'Yes, we offer short-term and long-term warehousing solutions in Lagos and Abuja. Our facilities are secure, climate-controlled, and monitored 24/7.',
    category: 'products',
    priority: 3,
    keywords: ['warehouse', 'storage', 'store', 'inventory'],
  },
  {
    question: 'What happens if my package is damaged?',
    answer: 'We take full responsibility for items damaged in transit. File a claim within 48 hours of delivery with photos. Insured items are compensated at full declared value.',
    category: 'policies',
    priority: 2,
    keywords: ['damage', 'broken', 'lost', 'claim', 'compensation'],
  },
]

const AUTOMOTIVE_KB: KBEntry[] = [
  {
    question: 'What automotive services do you offer?',
    answer: 'We offer vehicle sales, servicing, repairs, spare parts, diagnostics, and body work. We handle all vehicle makes and models with certified technicians.',
    category: 'products',
    priority: 1,
    keywords: ['service', 'offer', 'car', 'vehicle', 'repair', 'maintenance'],
  },
  {
    question: 'How do I book a service appointment?',
    answer: 'Send us your vehicle make/model, the service needed, and your preferred date. We will confirm your appointment and provide a cost estimate within 2 hours.',
    category: 'support',
    priority: 1,
    keywords: ['book', 'appointment', 'service', 'schedule'],
  },
  {
    question: 'What are your service charges?',
    answer: 'Basic servicing starts from ₦25,000. Diagnostic checks from ₦10,000. Major repairs are quoted after inspection. We provide transparent pricing with no hidden charges.',
    category: 'pricing',
    priority: 1,
    keywords: ['price', 'cost', 'charge', 'how much', 'rate'],
  },
  {
    question: 'What are your working hours?',
    answer: 'Our workshop is open Monday to Friday, 8am to 6pm, and Saturday 8am to 2pm. Emergency towing and roadside assistance available 24/7.',
    category: 'hours',
    priority: 1,
    keywords: ['hours', 'open', 'time', 'when', 'close'],
  },
  {
    question: 'Do you sell spare parts?',
    answer: 'Yes, we stock genuine and quality aftermarket spare parts for popular vehicle brands. If we do not have it in stock, we can source it within 2-5 business days.',
    category: 'products',
    priority: 2,
    keywords: ['parts', 'spare', 'component', 'replacement'],
  },
  {
    question: 'Do you offer vehicle diagnostics?',
    answer: 'Yes, we have advanced diagnostic equipment for all vehicle makes. Our computer diagnostics identify issues accurately, saving you time and money on unnecessary repairs.',
    category: 'products',
    priority: 2,
    keywords: ['diagnostic', 'check', 'scan', 'problem', 'issue'],
  },
  {
    question: 'Do you provide warranties on repairs?',
    answer: 'Yes, all our repairs come with a minimum 30-day warranty. Major repairs and part replacements carry up to 6 months warranty. Terms and conditions apply.',
    category: 'policies',
    priority: 2,
    keywords: ['warranty', 'guarantee', 'covered', 'assurance'],
  },
  {
    question: 'Do you offer pickup and delivery?',
    answer: 'Yes, we offer vehicle pickup and delivery within Lagos for a small fee. Your car is picked up, serviced, and returned to you. Perfect for busy professionals.',
    category: 'support',
    priority: 3,
    keywords: ['pickup', 'delivery', 'collect', 'bring', 'tow'],
  },
]

const FASHION_KB: KBEntry[] = [
  {
    question: 'What do you sell?',
    answer: 'We offer a curated collection of clothing, accessories, and footwear for men and women. Our range includes both ready-to-wear and custom/bespoke pieces.',
    category: 'products',
    priority: 1,
    keywords: ['sell', 'offer', 'collection', 'clothes', 'fashion'],
  },
  {
    question: 'Do you do custom orders?',
    answer: 'Yes! We create custom pieces tailored to your measurements and style preferences. Share your design inspiration and we will bring it to life. Allow 7-14 days for custom orders.',
    category: 'products',
    priority: 1,
    keywords: ['custom', 'bespoke', 'tailor', 'made to order', 'design'],
  },
  {
    question: 'What are your prices?',
    answer: 'Ready-to-wear pieces start from ₦8,000. Custom pieces from ₦25,000 depending on design complexity and fabric. We have options for every budget.',
    category: 'pricing',
    priority: 1,
    keywords: ['price', 'cost', 'how much', 'rate', 'affordable'],
  },
  {
    question: 'Do you deliver?',
    answer: 'Yes, we deliver nationwide. Lagos delivery takes 1-2 days. Other states 3-5 days. International shipping available on request. Free delivery on orders above ₦50,000.',
    category: 'support',
    priority: 1,
    keywords: ['delivery', 'ship', 'send', 'deliver', 'shipping'],
  },
  {
    question: 'What is your size range?',
    answer: 'We carry sizes XS to 4XL. For custom orders, we work with your exact measurements for a perfect fit. Send us your measurements or visit for a fitting.',
    category: 'products',
    priority: 2,
    keywords: ['size', 'fit', 'measurement', 'plus size', 'small', 'large'],
  },
  {
    question: 'Can I return or exchange items?',
    answer: 'Ready-to-wear items can be returned within 3 days if unworn with tags attached. Custom pieces are non-returnable but we offer free alterations if the fit is not perfect.',
    category: 'policies',
    priority: 2,
    keywords: ['return', 'exchange', 'refund', 'policy'],
  },
  {
    question: 'Do you have a physical store?',
    answer: 'Yes, visit our showroom to see our collection in person, get measured, and discuss custom designs. We are open Monday to Saturday, 10am to 7pm.',
    category: 'hours',
    priority: 2,
    keywords: ['store', 'shop', 'showroom', 'visit', 'location', 'address'],
  },
  {
    question: 'Do you style for events?',
    answer: 'Yes! We offer personal styling services for weddings, parties, corporate events, and photoshoots. Book a styling consultation and we will create the perfect look.',
    category: 'products',
    priority: 3,
    keywords: ['style', 'event', 'wedding', 'party', 'aso ebi'],
  },
  {
    question: 'What fabrics do you use?',
    answer: 'We use premium fabrics including ankara, lace, silk, cotton, and imported materials. All fabrics are carefully selected for quality, durability, and comfort.',
    category: 'products',
    priority: 3,
    keywords: ['fabric', 'material', 'ankara', 'lace', 'silk', 'quality'],
  },
]

// ── Industry Map ───────────────────────────────────────────────────────────

const INDUSTRY_KB_MAP: Record<string, KBEntry[]> = {
  retail: RETAIL_KB,
  restaurant: RESTAURANT_KB,
  real_estate: REAL_ESTATE_KB,
  professional_services: PROFESSIONAL_SERVICES_KB,
  health_beauty: HEALTH_BEAUTY_KB,
  healthcare: HEALTH_BEAUTY_KB,
  hotel: HOTEL_KB,
  education: EDUCATION_KB,
  agriculture: AGRICULTURE_KB,
  logistics: LOGISTICS_KB,
  automotive: AUTOMOTIVE_KB,
  manufacturing: AUTOMOTIVE_KB,
  fashion: FASHION_KB,
}

const INDUSTRY_TOPICS: Record<string, string> = {
  retail: 'products, pricing, delivery, returns, and store information',
  restaurant: 'menu, reservations, delivery, catering, and dining experience',
  real_estate: 'property listings, viewings, pricing, documentation, and property management',
  professional_services: 'services, consultations, fees, and engagement terms',
  health_beauty: 'treatments, appointments, pricing, products, and wellness services',
  healthcare: 'treatments, appointments, pricing, products, and wellness services',
  hotel: 'room bookings, rates, amenities, events, and guest services',
  education: 'programs, enrollment, fees, schedules, and certifications',
  agriculture: 'products, bulk supply, delivery, quality, and farming services',
  logistics: 'shipping, tracking, rates, delivery timelines, and warehousing',
  automotive: 'vehicle services, repairs, parts, diagnostics, and maintenance',
  manufacturing: 'vehicle services, repairs, parts, diagnostics, and maintenance',
  fashion: 'collections, custom orders, pricing, delivery, and styling services',
}

// ── Public API ─────────────────────────────────────────────────────────────

export function getIndustryKBTemplate(
  industry: string,
): IndustryKBTemplate | null {
  const normalised = industry.toLowerCase().replace(/[\s-]+/g, '_')
  const entries = INDUSTRY_KB_MAP[normalised]
  if (!entries) return null

  return {
    industry: normalised,
    systemPrompt: getIndustrySystemPrompt(normalised, '{businessName}'),
    entries,
  }
}

export function getIndustrySystemPrompt(
  industry: string,
  businessName: string,
): string {
  const normalised = industry.toLowerCase().replace(/[\s-]+/g, '_')
  const topics =
    INDUSTRY_TOPICS[normalised] || 'products, services, and general inquiries'
  const displayIndustry = normalised.replace(/_/g, ' ')

  return (
    `You are the AI assistant for ${businessName}, a ${displayIndustry} business in Nigeria. ` +
    `You help customers with inquiries about ${topics}. ` +
    `Be friendly, professional, and respond in a way that reflects Nigerian business culture. ` +
    `Use clear, simple English. When greeting, you may use phrases like "Good day" or "Welcome". ` +
    `If you don't know the answer, offer to connect the customer with a team member. ` +
    `Never make up information about prices, availability, or policies that you haven't been told. ` +
    `Always be helpful and aim to move the conversation toward a positive outcome for the customer.`
  )
}

export function getAllSupportedIndustries(): string[] {
  return Object.keys(INDUSTRY_KB_MAP)
}
