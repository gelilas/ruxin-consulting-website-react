/**
 * Central content for the Ruxin Consulting website.
 * Edit copy, stats, people, jobs, and articles here — UI components read from this file.
 */

export const company = {
  name: 'Ruxin Consulting',
  tagline: 'Your partner in every step.',
  email: 'ruxinconsulting@gmail.com',
  phone: '+251 988 987 777',
  location: 'Rwanda St, Addis Ababa',
  mapEmbedUrl: 'https://www.google.com/maps/place/Ruxin+Consulting/@8.9913339,38.7764826,17z/data=!4m15!1m8!3m7!1s0x164b85ea367df1a9:0x71eaf705c5b7e08e!2sRuxin+Consulting!8m2!3d8.9913286!4d38.7790575!10e1!16s%2Fg%2F11p27bxz_3!3m5!1s0x164b85ea367df1a9:0x71eaf705c5b7e08e!8m2!3d8.9913286!4d38.7790575!16s%2Fg%2F11p27bxz_3?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
  website: 'https://ruxinconsulting.com',
  socials: [] as { label: string; href: string }[],
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why us', href: '#why' },
  { label: 'Our team', href: '#team' },
  { label: 'Events', href: '/events' },
  { label: 'Careers', href: '/careers' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'FDI consulting · Ethiopia',
  headline: ['Set up and run your business', 'in Ethiopia with one local partner.'],
  body: 'We bring investment licensing, customs clearing, financial reporting, recruitment and legal support together, so you always know what happens next and who is responsible.',
  image: '/profile/hero.jpg',
  primaryCta: { label: 'Request a consultation', href: '#contact' },
  secondaryCta: { label: 'Explore our services', href: '#services' },
}

export const about = {
  eyebrow: 'About Us',
  headline: ['One partner for', 'doing business in Ethiopia.'],
  body: 'We assist clients in navigating Ethiopia’s business environment through practical consulting, regulatory coordination, and tailored administrative solutions.',
  paragraphs: [
    'Navigating Ethiopia’s business environment can involve complex administrative procedures, multiple government institutions, and fragmented service systems. These challenges can create additional time, coordination, and resource demands for businesses, particularly international investors unfamiliar with the local environment.',
    'Ruxin addresses these challenges through an integrated, one-stop service approach, bringing together essential business support services under one roof. From investment consulting and government liaison to logistics and customs clearance, financial services, recruitment, and legal support, we help clients coordinate their business needs through a single, reliable partner.',
  ],
  image: '/profile/contact-handshake.jpg',
  visionImage: '/profile/vision.jpg',
  vision: {
    title: 'Vision',
    body: 'To become Ethiopia’s trusted one-stop business solutions partner, simplifying the business environment for foreign investors and enabling international enterprises to thrive.',
  },
  mission: {
    title: 'Mission',
    body: 'To simplify foreign investment operations by integrating essential consulting and support services into a coordinated, client-centered solution that reduces complexity, improves efficiency, and supports sustainable business growth.',
  },
  valuesImage: '/profile/values.jpg',
  values: [
    {
      title: 'Integrity',
      body: 'We uphold honesty, transparency, and ethical conduct in every professional relationship.',
    },
    {
      title: 'Efficiency',
      body: 'We seek practical ways to simplify complex procedures, and help our clients use their time and resources effectively.',
    },
    {
      title: 'Client-centricity',
      body: 'We place our clients at the center of our work, developing responsive and tailored solutions to meet their needs.',
    },
    {
      title: 'Reliability',
      body: 'We prioritize consistent communication, careful follow-up, and dependable service delivery.',
    },
    {
      title: 'Collaboration',
      body: 'We connect services and professionals, to provide coordinated solutions and a more seamless client experience.',
    },
    {
      title: 'Continuous improvement',
      body: 'We continuously seek better ways to deliver our services, strengthen our capabilities, and create lasting value for our clients.',
    },
  ],
  stages: ['Establish', 'Operate', 'Grow'],
  stats: [] as { value: number; suffix: string; label: string }[],
}

export type ServiceId = 'consulting' | 'logistics' | 'recruitment' | 'finance' | 'legal'

export const services: {
  id: ServiceId
  number: string
  name: string
  concept: string[]
  title: string
  description: string
  capabilities: string[]
  image: string
  video: string
}[] = [
  {
    id: 'consulting',
    number: '01',
    name: 'Investment Consultancy',
    concept: ['Regulation', 'Registration', 'License'],
    title: 'Guidance through Ethiopia’s investment process.',
    description:
      'We guide foreign investors through Ethiopia’s investment regulations and requirements, providing clarity on applicable procedures and assisting them throughout the business registration and licensing process.',
    capabilities: ['Investment regulations', 'Business registration', 'Licensing', 'Government liaison'],
    image: '/profile/consulting-team.jpg',
    video: '',
  },
  {
    id: 'logistics',
    number: '02',
    name: 'Customs Clearing',
    concept: ['Documents', 'Clearance', 'Delivery'],
    title: 'Import and export, without the delay.',
    description:
      'We facilitate customs clearance by coordinating documentation, regulatory requirements, and relevant procedures to help businesses navigate import and export processes more smoothly and reduce unnecessary delays.',
    capabilities: ['Documentation', 'Import and export', 'Regulatory coordination', 'Clearance'],
    image: '/profile/customs-port.jpg',
    video: '',
  },
  {
    id: 'finance',
    number: '03',
    name: 'Financial Reporting',
    concept: ['Monthly', 'Annual', 'Compliance'],
    title: 'Reports that meet local requirements.',
    description:
      'We assist businesses with the preparation of monthly and annual financial reports in accordance with applicable local regulations, helping clients meet their reporting obligations and maintain proper financial documentation.',
    capabilities: ['Monthly reports', 'Annual reports', 'Local regulations', 'Financial documentation'],
    image: '/profile/finance-lead.jpg',
    video: '',
  },
  {
    id: 'recruitment',
    number: '04',
    name: 'Recruitment',
    concept: ['Source', 'Screen', 'Hire'],
    title: 'Teams that fit the work.',
    description:
      'We connect businesses with qualified talent by supporting candidate sourcing, screening, and recruitment coordination — helping clients build capable teams that align with their operational needs and business goals.',
    capabilities: ['Candidate sourcing', 'Screening', 'Recruitment coordination', 'Team building'],
    image: '/profile/recruitment-team.jpg',
    video: '',
  },
  {
    id: 'legal',
    number: '05',
    name: 'Legal Advisory',
    concept: ['Review', 'Contracts', 'Confidence'],
    title: 'Legal clarity for doing business here.',
    description:
      'We provide legal guidance and document review to help businesses understand relevant legal and regulatory requirements, address contractual matters, and navigate business-related legal procedures with greater confidence.',
    capabilities: ['Legal guidance', 'Document review', 'Contracts', 'Regulatory requirements'],
    image: '/profile/legal-advisor.jpg',
    video: '',
  },
]

export const clients: { name: string; mark: string; logo?: string }[] = [
  { name: 'Baijia Ceramic', mark: 'BAIJIA', logo: '/profile/logo-baijia.jpg' },
  { name: 'Junaid Group of Companies', mark: 'JUNAID', logo: '/profile/logo-junaid.jpg' },
  { name: 'Fuxing Plastics', mark: 'FUXING', logo: '/profile/logo-fuxing.png' },
  { name: 'Soluxe International', mark: 'SOLUXE', logo: '/profile/logo-soluxe.jpg' },
  { name: 'Muroo Systems', mark: 'MUROO', logo: '/profile/logo-muroo.jpg' },
  { name: 'Ipack Packaging', mark: 'IPACK', logo: '/profile/logo-ipack.jpg' },
  { name: 'China Southern', mark: 'CHINA SOUTHERN', logo: '/profile/logo-china-southern.jpg' },
  { name: 'Orison LNG CNG', mark: 'ORISON', logo: '/profile/logo-orison.jpg' },
  { name: 'DRAZ Group Co., Ltd.', mark: 'DRAZ', logo: '/profile/logo-draz.png' },
  { name: 'Fly', mark: 'FLY', logo: '/profile/logo-fly.png' },
]

export const whyChoose = {
  eyebrow: 'Why choose us',
  headline: ['A local partner', 'for the whole journey.'],
  body: 'From investment registration to ongoing compliance, we support you at every stage of doing business in Ethiopia.',
  image: '/profile/why-banner.jpg',
  items: [
    {
      title: 'Local expertise',
      body: 'In-depth understanding of Ethiopia’s business environment, regulatory requirements, and administrative procedures.',
      image: '/profile/why-local.jpg',
    },
    {
      title: 'End-to-end support',
      body: 'From investment registration to ongoing compliance, we support you at every stage of your business journey.',
      image: '/profile/why-support.jpg',
    },
    {
      title: 'Integrated service',
      body: 'Access multiple complementary business services through one trusted partner for a seamless experience.',
      image: '/profile/why-integrated.jpg',
    },
    {
      title: 'Reliability',
      body: 'We deliver professional, transparent, and timely services built on trust and accountability.',
      image: '/profile/why-reliability.jpg',
    },
    {
      title: 'Cross-cultural communication',
      body: 'With a multilingual team, we connect international investors with the local market through effective communication and coordination.',
      image: '/profile/why-culture.jpg',
    },
  ],
}

export const investmentIntelligence = {
  eyebrow: 'Investment intelligence',
  headline: ['Make decisions', 'with a clearer view.'],
  body: 'Ruxin can turn the moving parts of an investment journey into a simple decision view — helping leadership see what is ready, what is at risk, and what needs attention next.',
  image: '/profile/investment-intelligence.jpg',
  imageAlt: 'Business partners reviewing financial reports and growth plans',
  ctaLabel: 'Build an investor dashboard with us',
  ctaHref: '#contact',
  frameworkLabel: 'Illustrative framework',
  frameworkBody: 'A dashboard built around the decisions your business actually needs to make.',
  lenses: [
    { label: 'Market entry readiness', body: 'Track registrations, licenses, regulatory actions, and the next steps needed to establish in Ethiopia.' },
    { label: 'Operating performance', body: 'Bring reporting, compliance, customs, and administrative milestones into one clear operating view.' },
    { label: 'Growth visibility', body: 'Turn finance, people, and expansion priorities into a practical roadmap for the next decision.' },
  ],
}

export const testimonials: {
  quote: string
  detail: string
  name: string
  role: string
  company: string
  mark: string
  logo: string
}[] = [
  {
    quote: 'Ruxin walked us through registration and licensing in Ethiopia and kept every step easy to follow.',
    detail: 'Investment consultancy',
    name: 'Baijia Ceramic',
    role: 'Client',
    company: 'Baijia Ceramic',
    mark: 'BAIJIA',
    logo: '/profile/logo-baijia.jpg',
  },
  {
    quote: 'One local partner for compliance and coordination replaced a lot of back and forth for our team.',
    detail: 'Ongoing support',
    name: 'Junaid Group of Companies',
    role: 'Client',
    company: 'Junaid Group of Companies',
    mark: 'JUNAID',
    logo: '/profile/logo-junaid.jpg',
  },
  {
    quote: 'Customs paperwork used to stall our shipments. Ruxin now handles the clearance steps with us.',
    detail: 'Customs clearing',
    name: 'Fuxing Plastics',
    role: 'Client',
    company: 'Fuxing Plastics',
    mark: 'FUXING',
    logo: '/profile/logo-fuxing.png',
  },
  {
    quote: 'They understand the regulations, and they explain them in a way an international team can act on.',
    detail: 'Cross-border coordination',
    name: 'Soluxe International',
    role: 'Client',
    company: 'Soluxe International',
    mark: 'SOLUXE',
    logo: '/profile/logo-soluxe.jpg',
  },
  {
    quote: 'Careful with the documents, and easy to reach when a deadline is close.',
    detail: 'Reliable follow-through',
    name: 'China Southern',
    role: 'Client',
    company: 'China Southern',
    mark: 'CHINA SOUTHERN',
    logo: '/profile/logo-china-southern.jpg',
  },
  {
    quote: 'From setup through ongoing reporting, Ruxin has been a steady partner in Addis Ababa.',
    detail: 'End-to-end support',
    name: 'DRAZ Group Co., Ltd.',
    role: 'Client',
    company: 'DRAZ Group Co., Ltd.',
    mark: 'DRAZ',
    logo: '/profile/logo-draz.png',
  },
  {
    quote: 'Our monthly and annual reports are prepared to the standard local authorities expect.',
    detail: 'Financial reporting',
    name: 'Orison LNG CNG',
    role: 'Client',
    company: 'Orison LNG CNG',
    mark: 'ORISON',
    logo: '/profile/logo-orison.jpg',
  },
  {
    quote: 'Recruitment support helped us hire people who already understood the work on the ground.',
    detail: 'Recruitment',
    name: 'Ipack Packaging',
    role: 'Client',
    company: 'Ipack Packaging',
    mark: 'IPACK',
    logo: '/profile/logo-ipack.jpg',
  },
  {
    quote: 'Contract review gave us a clear picture before we committed to local partners.',
    detail: 'Legal advisory',
    name: 'Muroo Systems',
    role: 'Client',
    company: 'Muroo Systems',
    mark: 'MUROO',
    logo: '/profile/logo-muroo.jpg',
  },
  {
    quote: 'A practical team. They tell you the next step, then they follow through.',
    detail: 'Client partnership',
    name: 'Fly',
    role: 'Client',
    company: 'Fly',
    mark: 'FLY',
    logo: '/profile/logo-fly.png',
  },
]

/**
 * The previous placeholder people (names, titles, bios, LinkedIn links) were not real and
 * have been removed. Add real team members here, each with a real portrait and their own
 * LinkedIn profile URL (or omit `linkedin`), once confirmed.
 */
export type TeamMember = { name: string; role: string; bio: string; image: string; linkedin?: string }
export const team: TeamMember[] = []

/**
 * Placeholder vacancies and benefits were removed. Publish only real roles and benefits,
 * keeping one master list that every language is translated from.
 */
export type Job = {
  id: string
  title: string
  department: string
  location: string
  type: string
  summary: string
  description: string
  responsibilities: string[]
  requirements: string[]
}

export const careers: { headline: string; body: string; benefits: string[]; jobs: Job[] } = {
  headline: 'Build your future with us.',
  body: 'We are looking for ambitious people who want to solve meaningful problems and create real impact.',
  benefits: [],
  jobs: [],
}

export const insightCategories = ['All', 'Business', 'Logistics', 'Finance', 'Recruitment', 'Legal', 'Ruxin News'] as const

export type Insight = {
  id: string
  category: string
  date: string
  title: string
  description: string
  image: string
  readTime: string
}

/** Placeholder articles were removed. Add real, reviewed guides here. */
export const insights: Insight[] = []

export const assistant = {
  welcome: "Hello, I'm Ruxin Assistant. How can I help you set up or grow in Ethiopia?",
  suggestions: [
    'Tell me about your services',
    'I need investment consultancy',
    'Help with customs clearing',
    'How can I contact Ruxin?',
  ],
}

export const events: {
  eyebrow: string
  headline: string[]
  body: string
  items: {
    id: string
    title: string
    date: string
    endDate: string
    time: string
    location: string
    category: string
    summary: string
    description: string
    image: string
    video: string
    registerUrl: string
    registerLabel: string
  }[]
} = {
  eyebrow: 'Events',
  headline: ['Where we convene', 'investors and partners.'],
  body: 'Briefings, roundtables and site visits that connect international investors with the people shaping business in Ethiopia.',
  items: [
    {
      id: 'addis-investment-briefing',
      title: 'Addis Investment Briefing',
      date: '2026-03-12',
      endDate: '',
      time: '09:00 – 13:00 EAT',
      location: 'Hyatt Regency, Addis Ababa',
      category: 'Briefing',
      summary:
        'A half-day briefing on incentives, licensing and the practical steps to establishing a presence in Ethiopia.',
      description:
        'Our investment team walks through the current regulatory landscape, the incentives available by sector, and the licensing path from first application to operating permit. The session closes with an open clinic where you can put your own case to our consultants.',
      image: '/profile/consulting-team.jpg',
      video: '',
      registerUrl: '#contact',
      registerLabel: 'Request an invitation',
    },
    {
      id: 'manufacturing-site-visit',
      title: 'Industrial Park Site Visit',
      date: '2026-04-24',
      endDate: '',
      time: '08:30 – 16:00 EAT',
      location: 'Hawassa Industrial Park',
      category: 'Site visit',
      summary:
        'A guided day inside one of Ethiopia’s flagship industrial parks, with park management and current tenants.',
      description:
        'See the facilities, utilities and logistics corridors first hand, meet park management, and hear directly from manufacturers already operating on site about what the first eighteen months actually involved.',
      image: '/profile/customs-port.jpg',
      video: '',
      registerUrl: '#contact',
      registerLabel: 'Reserve a place',
    },
  ],
}
