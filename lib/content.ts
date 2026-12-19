/**
 * Central content for the Ruxin Consulting website.
 * Edit copy, stats, people, jobs, and articles here — UI components read from this file.
 */

export const company = {
  name: 'Ruxin Consulting',
  tagline: 'Your partner in every step.',
  email: 'ruxinconsulting@gmail.com',
  phone: '+251 988 987 777',
  location: 'Bole Rwanda, Fuad Building, Office no. 301, Addis Ababa',
  website: 'https://www.ruxinconsulting.com',
  socials: [] as { label: string; href: string }[],
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why us', href: '#why' },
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
  image: '/profile/about.jpg',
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
    image: '/profile/vision.jpg',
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
    image: '/profile/clients.jpg',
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
    image: '/profile/about.jpg',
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
    image: '/profile/hero.jpg',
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
    image: '/profile/cover.jpg',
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
  image: '/profile/clients.jpg',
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
