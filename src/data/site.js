export const NAV_LINKS = [
  { label: 'Services', hash: 'services' },
  { label: 'Portfolio', hash: 'portfolio' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Free Audit', to: '/audit' },
  { label: 'Blog', to: '/blogs' },
]

export const TYPED_WORDS = ['US home-service pros', 'dental practices', 'HVAC & plumbing', 'roofing & solar', 'local service brands']

export const STATS = [
  { value: '14 Days', label: 'Typical launch turnaround' },
  { value: '100%', label: 'Custom code & ownership' },
  { value: 'EST / CST', label: 'Daily US overlap' },
]

export const TECH_MARQUEE = ['React', 'Next.js', 'Node.js', 'Flutter', 'React Native', 'Swift', 'Kotlin', 'Laravel', 'Python', 'AWS', 'Figma', 'MongoDB']

export const ABOUT_POINTS = [
  'Dedicated project manager & transparent communication',
  'Agile delivery with regular demos and updates',
  'Scalable, secure, SEO-friendly code',
  'Post-launch support and maintenance',
]

export const ABOUT_CARDS = [
  { title: 'Our Mission', text: 'Deliver technology that creates measurable business value.' },
  { title: 'Our Vision', text: 'Be the most trusted digital partner for ambitious brands.' },
  { title: 'Our Values', text: 'Honesty, quality, ownership and continuous learning.' },
  { title: 'Our Promise', text: 'On-time delivery, fair pricing, no hidden surprises.' },
]

export const SERVICES = [
  { slug: 'website-design', icon: 'sparkles', title: 'Website Design', text: 'Conversion-focused, mobile-first website design built to turn visitors into calls and bookings.' },
  { slug: 'local-seo', icon: 'pin', title: 'Local SEO Services', text: 'Google Business Profile optimization, Maps 3-Pack rankings, local citations and service-area SEO.' },
  { slug: 'website-development', icon: 'globe', title: 'Website Development', text: 'Fast, responsive business websites, e-commerce stores and CMS-driven sites.' },
  { slug: 'web-app-development', icon: 'code', title: 'Web App Development', text: 'Custom dashboards, SaaS platforms, portals and admin systems built to scale.' },
  { slug: 'mobile-app-development', icon: 'phone', title: 'Mobile App Development', text: 'Native and cross-platform apps for Android and iOS with smooth UX.' },
  { slug: 'ui-ux-design', icon: 'palette', title: 'UI/UX Design', text: 'Research-led wireframes, prototypes and polished interfaces users love.' },
  { slug: 'digital-marketing', icon: 'chart', title: 'Digital Marketing', text: 'SEO, social media, Google & Meta ads and content to drive qualified leads.' },
  { slug: 'ai-custom-software', icon: 'cpu', title: 'AI & Custom Software', text: 'Automation, chatbots, ML features, APIs and integrations tailored to you.' },
  { slug: 'branding-graphics', icon: 'brush', title: 'Branding & Graphics', text: 'Logos, brand identity, banners, social creatives and motion graphics.' },
  { slug: 'qa-support-maintenance', icon: 'shield', title: 'QA, Support & Maintenance', text: 'Testing, performance tuning, security updates and 24/7 support options.' },
]

export const WHY_US = [
  { icon: 'bolt', title: 'Fast, Agile Delivery', text: 'Two-week sprints with working demos, so you see progress early and can adjust direction anytime.' },
  { icon: 'lock', title: 'Security First', text: 'Secure authentication, encrypted data, OWASP-aligned practices and regular dependency audits.' },
  { icon: 'layers', title: 'Scalable Architecture', text: 'Cloud-ready, modular systems that handle ten users today and ten million tomorrow.' },
  { icon: 'chat', title: 'Transparent Communication', text: 'Dedicated project manager, shared task board and weekly reports — no black boxes.' },
  { icon: 'wallet', title: 'Value-Driven Pricing', text: 'Clear milestones and fair quotes with no hidden charges. You pay for outcomes, not hours wasted.' },
  { icon: 'handshake', title: 'Long-Term Partnership', text: 'Ongoing support, upgrades and growth marketing long after launch day.' },
]

export const PORTFOLIO = [
  {
    type: 'shot', image: 'debteaser.jpg', name: 'DebtEase Relief',
    kind: 'Website · Finance · USA',
    desc: 'Debt relief lead-generation website with an interactive savings calculator, qualification form and click-to-call support.',
    tags: ['Lead Generation', 'Calculator', 'Responsive'],
    caseStudyTo: '/case-studies/debtease-relief',
    links: [{ label: 'Visit debteaserelif.com', url: 'https://debteaserelif.com/' }],
  },
  {
    type: 'shot', image: 'buzznest.jpg', name: 'Buzznest Media',
    kind: 'Website · Marketing Agency · India',
    desc: 'Bold, animated agency website for a social media marketing studio with services, work showcase and light/dark theme.',
    tags: ['Agency', 'Animations', 'Dark Mode'],
    links: [{ label: 'Visit buzznestmedia.com', url: 'https://buzznestmedia.com/' }],
  },
]

export const PROCESS = [
  { no: '01', title: 'Discover', text: 'We learn your goals, users and market, then define scope and timeline.' },
  { no: '02', title: 'Design', text: 'Wireframes and interactive prototypes you can review before coding.' },
  { no: '03', title: 'Develop', text: 'Agile sprints, regular demos and clean, tested code.' },
  { no: '04', title: 'Launch & Grow', text: 'Deployment, marketing support and ongoing improvements.' },
]

export const INDUSTRIES = [
  { icon: 'bank', label: 'Finance' }, { icon: 'bag', label: 'Retail & E-commerce' },
  { icon: 'health', label: 'Healthcare' }, { icon: 'book', label: 'Education' },
  { icon: 'home', label: 'Real Estate' }, { icon: 'plane', label: 'Travel' },
  { icon: 'film', label: 'Entertainment' }, { icon: 'energy', label: 'Energy' },
  { icon: 'signal', label: 'Telecom' }, { icon: 'landmark', label: 'Government' },
]

export const PLANS = [
  {
    name: 'Starter',
    price: '$799',
    priceUsd: 799,
    cadence: 'one-time',
    tagline: 'For local service pros & dental clinics needing a fast, high-converting site',
    cta: 'Book Free Audit',
    to: '/audit',
    ghost: true,
    features: [
      '5-page conversion-focused website',
      'Mobile-first UI + click-to-call CTAs',
      'On-page local SEO & Google Maps setup',
      'Lead capture form + thank-you tracking',
      '14-day launch & 30 days post-launch support',
    ],
  },
  {
    name: 'Growth',
    price: '$1,499',
    priceUsd: 1499,
    cadence: 'one-time',
    tagline: 'For multi-service teams scaling local SEO, booking & lead capture',
    cta: 'Book Free Audit',
    to: '/audit',
    featured: true,
    features: [
      'Up to 12 pages (service + city SEO pages)',
      'Online booking / calendar integration',
      'Technical SEO, schema & speed optimization',
      'Review widget, call-tracking & analytics setup',
      '60 days priority support & training',
    ],
  },
  {
    name: 'Dedicated Growth Partner',
    price: 'Custom',
    priceUsd: null,
    cadence: 'monthly retainer',
    tagline: 'Ongoing local SEO, landing pages & full-stack engineering',
    cta: 'Talk to Us',
    to: { pathname: '/', hash: '#contact' },
    ghost: true,
    features: [
      'Monthly local SEO & Google Business optimization',
      'New service-area landing pages & A/B tests',
      'Dedicated developer & SEO strategist',
      'Weekly US-hours check-ins & reporting',
      'Priority SLA & continuous maintenance',
    ],
  },
]

export const BUDGET_OPTIONS = [
  '$799 – Starter Website',
  '$1,499 – Growth Website + Local SEO',
  '$2,500+ – Custom Web / App / Retainer',
  'Not sure yet — start with Free Audit',
]

export const TESTIMONIALS = [
  {
    category: 'Finance & Lead Generation',
    title: 'Conversion-First Websites',
    text: 'Interactive calculators, clear trust sections, qualification forms, and click-to-call CTAs built for both paid ads and organic search.',
    meta: 'Live work · DebtEase Relief (USA)',
  },
  {
    category: 'Marketing & Creative Studios',
    title: 'Modern Brand Showcases',
    text: 'Fast, animated websites with dark and light themes, portfolio showcases, and responsive layouts that reflect your creative bar.',
    meta: 'Live work · Buzznest Media (India)',
  },
  {
    category: 'Local Services & Dental',
    title: 'Local SEO & Booking Flows',
    text: 'Mobile-first service pages, Google Business Profile setup, online booking, and clean analytics with full code ownership from day one.',
    meta: 'US EST / CST overlap available',
  },
]

export const FAQS = [
  { q: 'How long does a typical project take?', a: 'Starter websites typically launch in about 14 days. Larger Growth builds usually take 2–4 weeks, and web or mobile apps 2–4 months depending on scope. We share a clear timeline after discovery.' },
  { q: 'How much does it cost?', a: 'Our published packages are the Starter Website at $799 and the Growth Website at $1,499 (India: ₹9,999 / ₹19,999; UK: £649 / £1,199). Final pricing depends on scope, and we confirm a fixed or milestone-based quote before starting.' },
  { q: 'Do you provide support after launch?', a: 'Yes. We offer maintenance plans covering updates, bug fixes, security and performance monitoring.' },
  { q: 'Will I own the source code?', a: 'Absolutely. Once the project is paid for, all code and assets are yours.' },
  { q: 'Can you work with our existing product?', a: 'Yes — we can audit, redesign, extend or take over maintenance of existing websites and apps.' },
]

export const CONTACT = {
  email: 'admin@thvtechnologies.com',
  // LEAD FORMS: paste the second email address here (the one that should
  // receive audit + contact form leads, NOT admin@). This one line is the
  // only change needed before deploying. After the one-time FormSubmit
  // activation, this can be replaced with the random alias FormSubmit
  // emails you, so the address itself is not visible in the page code.
  leadEmail: 'datathv0@gmail.com',
  phone: '+91 70420 88606',
  phoneHref: 'tel:+917042088606',
  address: 'New Delhi, India · serving US clients',
  hours: 'Mon – Sat, US EST/CST overlap available',
  whatsapp: 'https://wa.me/917042088606',
  linkedin: '', // TODO: add real LinkedIn company page URL when live
  bookingUrl: 'mailto:admin@thvtechnologies.com?subject=Free%20audit%20call', // TODO: replace with working Cal.com link
}

export const SERVICE_OPTIONS = [
  'Website + Local SEO (Home Services)',
  'Dental Practice Website & Booking',
  'Website Development',
  'Web App',
  'Mobile App',
  'UI/UX Design',
  'Digital Marketing',
  'Other',
]

export const LEGAL_LINKS = [
  { to: '/terms', label: 'Terms & Conditions' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/refund', label: 'Refund & Cancellation' },
  { to: '/cookies', label: 'Cookie Policy' },
  { to: '/disclaimer', label: 'Disclaimer' },
]
