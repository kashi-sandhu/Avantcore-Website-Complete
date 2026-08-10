/** Image helper — maps live-site paths to /images/... */
export const img = (path: string) => {
  const clean = path.replace(/^\//, '')
  return `/images/${clean.split('/').map(encodeURIComponent).join('/')}`
}

export const company = {
  name: 'AVANTCORE',
  fullName: 'AVANTCORE Technologies',
  tagline: 'Driving Innovation, Delivering Excellence',
  email: 'info@avantcoretech.com',
  support: 'support@avantcoretech.com',
  sales: 'sales@avantcoretech.com',
  /** Contact form submissions are delivered here */
  formInbox: 'yamin.virk@gmail.com',
  phones: ['+44 7429 688461', '+92 3214444146'],
  whatsapp: '923214444146',
  logo: img('logo-avantcore-white.png'),
  addresses: [
    {
      label: 'London, United Kingdom',
      lines: 'Orega 4 Longwalk, Stockley Park, Uxbridge UB11 1FE, London.',
    },
    {
      label: 'Lahore, Pakistan',
      lines: '93-CCA, 1st Floor, Commercial Sector DD, DHA Phase 4, Lahore.',
    },
  ],
  social: {
    linkedin: 'https://www.linkedin.com/company/avantcore/',
    facebook: 'https://www.facebook.com/share/1D8UoyVNHh/',
  },
  locations: [
    'London, United Kingdom',
  ],
}

export const nav = [
  {
    label: 'Services',
    href: '/services',
    featured: {
      image: img('advanced-analytics.jpg'),
      title: 'Why Data Standards Matter',
      description: 'Understand the importance of data standards in modern enterprise architecture.',
      href: '/services/data-management',
    },
    columns: [
      {
        title: 'Digital',
        items: [
          { label: 'Digital Consulting & Strategy', href: '/services/digital-consulting' },
          { label: 'Digital Commerce', href: '/services/digital-commerce' },
          { label: 'Business Applications', href: '/services/business-apps' },
        ],
      },
      {
        title: 'Data & Analytics',
        items: [
          { label: 'Data Modernization', href: '/services/data-modernization' },
          { label: 'Advanced Analytics', href: '/services/advanced-analytics' },
          { label: 'Connected Intelligence', href: '/services/connected-intelligence' },
          { label: 'Data Management', href: '/services/data-management' },
          { label: 'Generative AI', href: '/services/generative-ai' },
        ],
      },
      {
        title: 'Cloud',
        items: [
          { label: 'Cloud Operations & Migration', href: '/services/cloud-migration' },
          { label: 'Cloud Development & Integration', href: '/services/cloud-development' },
          { label: 'Managed Services', href: '/services/managed-services' },
        ],
      },
      {
        title: 'More Services',
        items: [
          { label: 'Digital Infrastructure Services', href: '/services/infrastructure' },
          { label: 'Security', href: '/services/security' },
          { label: 'Emerging Technologies', href: '/services/emerging-tech' },
          { label: 'Business Process Services', href: '/services/bps' },
        ],
      },
    ],
  },
  {
    label: 'Products',
    href: '/products',
    featured: {
      image: img('cloud_billing_manager.jpg'),
      title: 'AVANTCORE Product Suite',
      description: 'Enterprise-ready products designed to streamline operations, growth, and intelligence.',
      href: '/products',
    },
    columns: [
      {
        title: 'Core Products',
        items: [
          { label: 'Cloud Billing Manager', href: '/products/cloud-billing-manager' },
          { label: 'Inventooly – Smart Inventory Suite', href: '/products/inventooly' },
          { label: 'AVANTCORE CRM', href: '/products/crm' },
          { label: 'AVANTCORE Workforce', href: '/products/workforce' },
        ],
      },
      {
        title: 'Enterprise Suites',
        items: [
          { label: 'AVANTCORE ERP Suite', href: '/products/erp-suite' },
          { label: 'AVANTCORE Data Intelligence Suite', href: '/products/data-intelligence' },
          { label: 'AVANTCORE Digital Growth Suite', href: '/products/digital-growth' },
        ],
      },
    ],
  },
  { label: 'About', href: '/about' },
]

export const heroSlides = [
  {
    title: 'Sales And Distribution Management',
    subtitle: 'The system allows you to create sales, manage distribution operations',
    description:
      'Manage distribution operations effectively with delivery, receiving, and fulfillment.',
    buttonText: 'Learn More',
    backgroundImage: img('banners/hero-sales-distribution.jpg'),
    link: '/products',
  },
  {
    title: 'HRMS Payroll And Compliance',
    subtitle: 'Complete HR management solution',
    description:
      'Manage organisation employees HR and payroll, performance management, task assignments and recruitment.',
    buttonText: 'Explore HRMS',
    backgroundImage: img('banners/hero-hrms.jpg'),
    link: '/products',
  },
  {
    title: 'Inventory And Purchase Order Management',
    subtitle: 'Smart inventory tracking',
    description:
      'The solution allows you to manage orders from customers/suppliers, including tracking order status and inventory levels.',
    buttonText: 'View Features',
    backgroundImage: img('banners/hero-inventory.jpg'),
    link: '/products',
  },
]

export const pageBanners = {
  about: img('about/banner.jpg'),
  services: img('banners/page-services.jpg'),
  products: img('banners/page-products.jpg'),
  career: img('banners/page-career.jpg'),
  contact: img('banners/page-contact.jpg'),
  news: img('newsandevents/latest1.jpg'),
}

export const aboutProfile =
  'AVANTCORE Technologies has been at the forefront of delivering innovative software solutions and services since its establishment. Our team at AVANTCORE is dedicated to providing tailored solutions to a diverse range of industries and sectors, ensuring that every project meets the client\'s specifications, budget, and quality standards. From small businesses to enterprise-level corporations, AVANTCORE offers comprehensive IT services and software solutions for US, UK, KSA & Pakistan. We pride ourselves on our ability to identify the unique IT requirements of companies and develop customized products and services to meet those needs effectively. With our full-range in-house development capabilities, clients can trust that AVANTCORE will deliver the right solutions to drive their businesses forward.'

export const aboutImage = img('about/company-profile.jpg')
export const aboutExpertiseImage = img('about/expertise.jpg')
export const aboutMissionImage = img('about/mission.jpg')

export const solutions = [
  {
    title: 'Enterprise Resource Planning (ERP)',
    desc: 'Cutting-edge ERP solutions to streamline operations, boost productivity, and drive growth.',
    link: '/products',
    image: img('Enterprise Resource Planning (ERP).jpg'),
  },
  {
    title: 'Geographic Information System (GIS)',
    desc: 'Advanced GIS solutions to harness the power of spatial data for informed decision-making.',
    link: '/products',
    image: img('geographic information system (GIS).jpg'),
  },
  {
    title: 'Business Intelligence (BI) and Analytics',
    desc: 'State-of-the-art BI and Analytics solutions to convert your data into strategic insights.',
    link: '/products',
    image: img('Business Intelligence (BI) and Analytics_.jpg'),
  },
  {
    title: 'Customer Relationship Management',
    desc: 'Custom CRM solutions to streamline and optimize your customer interactions and sales.',
    link: '/products',
    image: img('Customer Relationship Management.jpg'),
  },
  {
    title: 'Human Capital Management (HCM)',
    desc: 'Innovative HCM solutions to optimize workforce management and enhance performance.',
    link: '/products',
    image: img('Human Capital Management (HCM).jpg'),
  },
]

export const services = [
  {
    title: 'Data Management And Analytics',
    desc: 'Transform raw data into actionable insights, driving efficiency, innovation, and growth.',
    link: '/services',
    image: img('Data Management And Analytics.jpg'),
  },
  {
    title: 'Custom Software Development',
    desc: 'Scalable, flexible, and usable solutions to help your organization thrive.',
    link: '/services',
    image: img('Custom Software Development.jpg'),
  },
  {
    title: 'Application Integration',
    desc: 'Enhance efficiency, reduce costs, and improve decision-making with optimized application ecosystems.',
    link: '/services',
    image: img('Application Integration.jpg'),
  },
  {
    title: 'Cloud Solutions',
    desc: 'Harness the power of the cloud to enhance flexibility, scalability, and innovation.',
    link: '/services',
    image: img('Cloud Solutions.jpg'),
  },
  {
    title: 'GIS Integration And Solutions',
    desc: 'Seamless integration of GIS technology into your workflows.',
    link: '/services',
    image: img('GIS Integration And Solutions.jpg'),
  },
  {
    title: 'Training And Support',
    desc: 'Dedicated support team ensures smooth operations and rapid issue resolution.',
    link: '/services',
    image: img('Training And Support.jpg'),
  },
]

export const detailedServices = [
  {
    id: 'digital-consulting',
    title: 'Digital Consulting & Strategy',
    desc: 'Transform your business with strategic digital initiatives. Our consulting team develops comprehensive strategies to modernize operations, improve customer experiences, and drive measurable digital transformation outcomes aligned with your business objectives.',
    image: img('Digital Consulting.jpg'),
  },
  {
    id: 'digital-commerce',
    title: 'Digital Commerce',
    desc: 'Build scalable e-commerce platforms that drive engagement and revenue. From omnichannel experiences to personalized recommendations, we deliver solutions that optimize conversion and create seamless shopping experiences across all touchpoints.',
    image: img('pexels-n-voitkevich-6214477.jpg'),
  },
  {
    id: 'business-apps',
    title: 'Business Applications',
    desc: 'Custom enterprise applications tailored to your unique business processes, integrating seamlessly with existing systems to unlock productivity and growth.',
    image: img('Custom Software Development.jpg'),
  },
  {
    id: 'data-modernization',
    title: 'Data Modernization',
    desc: 'Modernize legacy data platforms into scalable, cloud-ready architectures that improve accessibility, quality, and speed of insight across your organization.',
    image: img('Data Management And Analytics.jpg'),
  },
  {
    id: 'advanced-analytics',
    title: 'Advanced Analytics',
    desc: 'Unlock the power of your data with advanced analytics solutions that surface insights, forecast trends, and support confident decision-making across the enterprise.',
    image: img('Advanced Analytics.jpg'),
  },
  {
    id: 'connected-intelligence',
    title: 'Connected Intelligence',
    desc: 'Connect systems, teams, and data streams into an intelligent operating layer that improves visibility and accelerates enterprise decision cycles.',
    image: img('advanced-analytics.jpg'),
  },
  {
    id: 'data-management',
    title: 'Data Management',
    desc: 'Establish trusted data foundations with governance, integration, and quality practices that keep enterprise information accurate, secure, and usable.',
    image: img('Data Management And Analytics.jpg'),
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    desc: 'Apply generative AI safely and practically to automate workflows, improve customer experiences, and unlock new productivity across business functions.',
    image: img('Advanced Analytics.jpg'),
  },
  {
    id: 'cloud-migration',
    title: 'Cloud Operations & Migration',
    desc: 'Move workloads to the cloud with minimal disruption. We plan, migrate, and optimize infrastructure for performance, resilience, and cost efficiency.',
    image: img('Cloud Solutions.jpg'),
  },
  {
    id: 'cloud-development',
    title: 'Cloud Development & Integration',
    desc: 'Design and build cloud-native applications and integrations that scale with demand and connect cleanly with your existing technology stack.',
    image: img('Cloud Solutions.jpg'),
  },
  {
    id: 'managed-services',
    title: 'Managed Services',
    desc: 'Keep operations stable with proactive managed services covering monitoring, support, maintenance, and continuous improvement.',
    image: img('Training And Support.jpg'),
  },
  {
    id: 'infrastructure',
    title: 'Digital Infrastructure Services',
    desc: 'Strengthen digital infrastructure with reliable architecture, networking, and platform services that support growth and business continuity.',
    image: img('Application Integration.jpg'),
  },
  {
    id: 'security',
    title: 'Security',
    desc: 'Protect your digital assets with enterprise-grade security services covering assessment, hardening, monitoring, and incident response.',
    image: img('Security.jpg'),
  },
  {
    id: 'emerging-tech',
    title: 'Emerging Technologies',
    desc: 'Explore and adopt emerging technologies that create competitive advantage, from intelligent automation to next-generation digital platforms.',
    image: img('Digital Consulting.jpg'),
  },
  {
    id: 'bps',
    title: 'Business Process Services',
    desc: 'Streamline and optimize business processes with technology-enabled services that reduce cost, improve quality, and free teams to focus on growth.',
    image: img('Custom Software Development.jpg'),
  },
]

export const serviceById = Object.fromEntries(detailedServices.map((s) => [s.id, s]))

export const products = [
  {
    id: 'cloud-billing-manager',
    title: 'Cloud Billing Manager',
    desc: 'Cloud billing management for modern subscription and usage-based operations with accurate invoicing and revenue visibility.',
    image: img('cloud_billing_manager.jpg'),
    link: '/products/cloud-billing-manager',
  },
  {
    id: 'inventooly',
    title: 'Inventooly – Smart Inventory Suite',
    desc: 'Smart inventory suite for stock control, purchase orders, warehouse tracking, and real-time inventory visibility.',
    image: img('inventooly.jpg'),
    link: '/products/inventooly',
  },
  {
    id: 'crm',
    title: 'AVANTCORE CRM',
    desc: 'Customer relationship management built for sales pipelines, engagement tracking, and lasting client relationships.',
    image: img('crm_product.jpg'),
    link: '/products/crm',
  },
  {
    id: 'workforce',
    title: 'AVANTCORE Workforce',
    desc: 'Complete workforce and HRMS platform for payroll, attendance, performance, and employee lifecycle management.',
    image: img('hrms.jpg'),
    link: '/products/workforce',
  },
  {
    id: 'erp-suite',
    title: 'AVANTCORE ERP Suite',
    desc: 'End-to-end ERP suite that unifies finance, operations, inventory, and reporting in one enterprise platform.',
    image: img('ERP.jpg'),
    link: '/products/erp-suite',
  },
  {
    id: 'data-intelligence',
    title: 'AVANTCORE Data Intelligence Suite',
    desc: 'Turn enterprise data into actionable intelligence with analytics, dashboards, and decision-ready insights.',
    image: img('advanced-analytics.jpg'),
    link: '/products/data-intelligence',
  },
  {
    id: 'digital-growth',
    title: 'AVANTCORE Digital Growth Suite',
    desc: 'Accelerate digital growth with connected commerce, automation, and customer experience capabilities.',
    image: img('pexels-n-voitkevich-6214477.jpg'),
    link: '/products/digital-growth',
  },
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))

export const engageActions = [
  {
    id: 'consultation',
    title: 'Free Consultation',
    desc: 'Talk with our experts and map the right technology path for your business.',
    href: '/contact?intent=consultation',
    cta: 'Book Now',
  },
  {
    id: 'proposal',
    title: 'Request Proposal',
    desc: 'Share your requirements and receive a tailored proposal from our team.',
    href: '/contact?intent=proposal',
    cta: 'Request Now',
  },
  {
    id: 'services',
    title: 'View Services',
    desc: 'Explore our full range of digital, cloud, data, and enterprise services.',
    href: '/services',
    cta: 'Explore',
  },
  {
    id: 'marketing',
    title: 'Contact Marketing Team',
    desc: 'Connect with marketing for partnerships, campaigns, and collaboration.',
    href: '/contact?intent=marketing',
    cta: 'Contact',
  },
]

export const industries = [
  {
    id: 'banking',
    title: 'Banking & Financial Services',
    desc: 'Transforming financial services with secure, scalable technology platforms.',
    image: img('Advanced Analytics.jpg'),
  },
  {
    id: 'retail',
    title: 'Retail & CPG',
    desc: 'Industry-specific solutions for digital excellence across retail and consumer goods.',
    image: img('retail-cpg.jpg'),
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    desc: 'Technology that improves patient outcomes and operational efficiency.',
    image: img('Healthcare.jpg'),
  },
  {
    id: 'telecom',
    title: 'Telecommunications',
    desc: 'Connected platforms that support growth, reliability, and customer experience.',
    image: img('cloud.webp'),
  },
  {
    id: 'public-sector',
    title: 'Public Sector',
    desc: 'Modern digital services for government and public-sector organizations.',
    image: img('GIS.jpg'),
  },
  {
    id: 'energy',
    title: 'Energy & Utilities',
    desc: 'Operational intelligence and systems for energy and utility enterprises.',
    image: img('ayan_energy.jpg'),
  },
]

export const industryById = Object.fromEntries(industries.map((i) => [i.id, i]))

export const techPartners = [
  { src: img('apple_logo_1988.jpg'), alt: 'Apple' },
  { src: img('Node.js_logo_2015.svg_.jpg'), alt: 'Node.js' },
  { src: img('duckdb.jpg'), alt: 'DuckDB' },
  { src: img('Google-flutter-logo.svg_.jpg'), alt: 'Flutter' },
  { src: img('hexagon.jpg'), alt: 'Hexagon' },
  { src: img('postgresql.jpg'), alt: 'PostgreSQL' },
  { src: img('Windows-Logo.jpg'), alt: 'Windows 11' },
  { src: img('Django-Logo.jpg'), alt: 'Django' },
  { src: img('mapbox.jpg'), alt: 'Mapbox' },
  { src: img('OpenLayers-370x206-1.jpg'), alt: 'OpenLayers' },
  { src: img('android.jpg'), alt: 'Android' },
  { src: img('PHP-Logo-PNG-Image.jpg'), alt: 'PHP' },
  { src: img('laravel.jpg'), alt: 'Laravel' },
  { src: img('codigniter.jpg'), alt: 'CodeIgniter' },
  { src: img('Expressjs.jpg'), alt: 'Express' },
  { src: img('angularjs-logo-600x394-1.jpg'), alt: 'AngularJS' },
]

export const clients = [
  { src: img('rising_distribution.jpg'), alt: 'Rising Distribution' },
  { src: img('dixy_chicken.jpg'), alt: 'Dixy Chicken' },
  { src: img('agc_pak.jpg'), alt: 'AGC Pakistan' },
  { src: img('riyal_commision.jpg'), alt: 'Riyal Commission' },
  { src: img('punjab_health_foundation.jpg'), alt: 'Punjab Health Foundation' },
  { src: img('prime_food_distribution.jpg'), alt: 'Prime Food Distribution' },
  { src: img('inventooly.jpg'), alt: 'Inventooly' },
  { src: img('hyundai.jpg'), alt: 'Hyundai' },
  { src: img('aryana_food.jpg'), alt: 'Aryana Food' },
  { src: img('star_food.jpg'), alt: 'Star Food' },
  { src: img('housr.jpg'), alt: 'Housr' },
  { src: img('urtasker.jpg'), alt: 'Urtasker' },
  { src: img('girlzwhosell.jpg'), alt: 'GirlzWhoSell' },
  { src: img('ayan_energy.jpg'), alt: 'Ayan Energy' },
  { src: img('cloud_billing_manager.jpg'), alt: 'Cloud Billing Manager' },
  { src: img('crm_avantcore.jpg'), alt: 'CRM Avantcore' },
]

export const testimonials = [
  {
    name: 'Jeniffer Parker',
    designation: 'Operations Director',
    company: 'Rising Distribution',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80',
    text: "We are incredibly impressed with Avantcore Technology's services. Their Sales and Distribution System has transformed our business operations, providing us with a user-friendly interface and efficient tools. Their HRMS & Payroll Solution simplified our HR processes and improved employee management. Their dedication to after-sale support has made us loyal customers for life.",
  },
  {
    name: 'Michael Steven',
    designation: 'Business Manager',
    company: 'Dixy Chicken',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
    text: 'Avantcore Technology has exceeded our expectations. Their Sales and Distribution System has boosted our sales process, with its intuitive design and easy navigation. The HRMS & Payroll Solution they provided streamlined our HR tasks, saving us time and resources. Their after-sale service has been outstanding, providing timely assistance whenever we needed it.',
  },
  {
    name: 'Laura Martinez',
    designation: 'Finance Manager',
    company: 'AGC Pakistan',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80',
    text: "We are beyond satisfied with Avantcore Technology's services. Their Sales and Distribution System transformed the way we handle sales, with its elegant design and unmatched efficiency. Their Inventory and Purchase Management Solution has been a game-changer, simplifying our supply chain processes and reducing costs. Their after-sale support has been top-notch, making us feel valued as a client.",
  },
  {
    name: 'Ayesha Khan',
    designation: 'Project Lead',
    company: 'Prime Food Distribution',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
    text: "Avantcore's team delivered our project on time and exceeded our expectations. Their professionalism and technical expertise are unmatched. We highly recommend their services to anyone looking for reliable tech partners.",
  },
  {
    name: 'John Doe',
    designation: 'IT Director',
    company: 'Inventooly',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
    text: 'The support and dedication from Avantcore Technologies have been phenomenal. Their solutions are robust, scalable, and user-friendly. We look forward to working with them again!',
  },
  {
    name: 'Sara Lee',
    designation: 'CEO',
    company: 'Aryana Food',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80',
    text: 'From consultation to delivery, Avantcore was with us every step of the way. Their innovative approach and attention to detail made all the difference.',
  },
]

export const team = [
  {
    name: 'Yamin Virk',
    title: 'Founder & CEO',
    img: img('newsandevents/yamin_virk.jpg'),
    linkedin: 'https://www.linkedin.com/in/yamin-virk-4b594a17/',
  },
  {
    name: 'Athar Butt',
    title: 'Business Development',
    img: img('newsandevents/athar_butt.jpg'),
    linkedin:
      'https://www.linkedin.com/in/matharsaeed?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app&original_referer=',
  },
  {
    name: 'Babar Azeem Khan',
    title: 'Senior Developer',
    img: img('newsandevents/babar.jpg'),
    linkedin:
      'https://www.linkedin.com/in/babar-azeem-a28b15176?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  },
  {
    name: 'Rana Rizwan Sarwar',
    title: 'Senior Executive',
    img: img('rana rizwan sarwar .jpg'),
    linkedin: 'https://www.linkedin.com/in/rana-rizwan-sarwar-55092670',
  },
]

export const visionPillars = [
  {
    title: 'Clear Vision',
    desc: 'We see the future of technology and guide our clients toward it with clarity and purpose.',
    image: img('about/vision-clear.jpg'),
  },
  {
    title: 'Innovation Driver',
    desc: 'We drive technological innovation that creates competitive advantages for our partners.',
    image: img('about/vision-innovation.jpg'),
  },
  {
    title: 'Strategic Focus',
    desc: 'Every initiative is aligned with long-term strategic objectives and measurable outcomes.',
    image: img('about/vision-strategy.jpg'),
  },
  {
    title: 'Market Leadership',
    desc: 'We aim to be the most trusted and innovative technology partner in our sectors.',
    image: img('about/vision-leadership.jpg'),
  },
]

export const missionText =
  'We strive to empower businesses with cutting-edge tools and strategies, driving them towards unparalleled success in the digital landscape. Through relentless innovation and a commitment to excellence, we aim to shape the future of technology.'

export const careerJobs = [
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    type: 'Full-time',
    location: 'Lahore, Pakistan',
    skills: ['React', 'Vue', 'Angular', 'TypeScript'],
  },
  {
    id: 'backend-developer',
    title: 'Backend Developer',
    type: 'Full-time',
    location: 'Lahore, Pakistan',
    skills: ['Node.js', 'Python', 'Java', 'API'],
  },
  {
    id: 'fullstack-developer',
    title: 'Full Stack Developer',
    type: 'Full-time',
    location: 'Lahore, Pakistan',
    skills: ['Frontend', 'Backend', 'Databases'],
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    type: 'Full-time',
    location: 'Lahore, Pakistan',
    skills: ['Cloud', 'Docker', 'Kubernetes', 'AWS'],
  },
  {
    id: 'qa-engineer',
    title: 'QA Engineer',
    type: 'Full-time',
    location: 'Lahore, Pakistan',
    skills: ['Testing', 'Automation', 'Quality Assurance'],
  },
  {
    id: 'sales-executive',
    title: 'Sales Executive',
    type: 'Full-time',
    location: 'Lahore, Pakistan',
    skills: ['Sales', 'Client Relations', 'CRM'],
  },
]

export const contactServices = [
  'Digital Consulting & Strategy',
  'ERP Solutions',
  'GIS Solutions',
  'BI & Analytics',
  'CRM',
  'HCM / HRMS',
  'Sales & Distribution',
  'Inventory Management',
  'Cloud Solutions',
  'Other',
]

export const newsFilters = [
  { id: 'all', label: 'All' },
  { id: 'featured', label: 'Featured' },
  { id: 'event', label: 'Events' },
  { id: 'news', label: 'News' },
  { id: 'milestone', label: 'Milestones' },
] as const

export type NewsCategory = (typeof newsFilters)[number]['id']

/** Gallery from the live AVANTCORE News & Events page */
export const newsEvents = [
  {
    id: 1,
    src: img('newsandevents/latest1.jpg'),
    webp: img('newsandevents/latest1.webp'),
    category: 'featured' as NewsCategory,
    date: '2024-06-10',
    location: 'Lahore',
    title: 'Latest Highlight',
  },
  {
    id: 2,
    src: img('newsandevents/latest2.jpg'),
    webp: img('newsandevents/latest2.webp'),
    category: 'featured' as NewsCategory,
    date: '2024-06-09',
    location: 'Islamabad',
    title: 'Company Spotlight',
  },
  {
    id: 3,
    src: img('newsandevents/IMG_1540.jpg'),
    webp: img('newsandevents/IMG_1540.webp'),
    category: 'event' as NewsCategory,
    date: '2024-06-08',
    location: 'Karachi',
    title: 'Team Gathering',
  },
  {
    id: 4,
    src: img('newsandevents/IMG_1488.jpg'),
    webp: img('newsandevents/IMG_1488.webp'),
    category: 'event' as NewsCategory,
    date: '2024-06-07',
    location: 'Lahore',
    title: 'Office Celebration',
  },
  {
    id: 5,
    src: img('newsandevents/IMG_1535.jpg'),
    webp: img('newsandevents/IMG_1535.webp'),
    category: 'news' as NewsCategory,
    date: '2024-06-06',
    location: 'Remote',
    title: 'Team Update',
  },
  {
    id: 6,
    src: img('newsandevents/IMG_1364.jpg'),
    webp: img('newsandevents/IMG_1364.webp'),
    category: 'event' as NewsCategory,
    date: '2024-06-05',
    location: 'Karachi',
    title: 'Client Event',
  },
  {
    id: 7,
    src: img('newsandevents/IMG_1579.jpg'),
    webp: img('newsandevents/IMG_1579.webp'),
    category: 'news' as NewsCategory,
    date: '2024-06-04',
    location: 'Lahore',
    title: 'Workplace Moments',
  },
  {
    id: 8,
    src: img('newsandevents/IMG_1564.jpg'),
    webp: img('newsandevents/IMG_1564.webp'),
    category: 'event' as NewsCategory,
    date: '2024-06-03',
    location: 'Islamabad',
    title: 'Community Meetup',
  },
  {
    id: 9,
    src: img('newsandevents/IMG_1545.jpg'),
    webp: img('newsandevents/IMG_1545.webp'),
    category: 'milestone' as NewsCategory,
    date: '2024-06-02',
    location: 'Global',
    title: 'Company Milestone',
  },
  {
    id: 10,
    src: img('newsandevents/IMG_1513.jpg'),
    webp: img('newsandevents/IMG_1513.webp'),
    category: 'event' as NewsCategory,
    date: '2024-06-01',
    location: 'Karachi',
    title: 'Team Outing',
  },
  {
    id: 11,
    src: img('newsandevents/IMG_1504.jpg'),
    webp: img('newsandevents/IMG_1504.webp'),
    category: 'news' as NewsCategory,
    date: '2024-05-31',
    location: 'Lahore',
    title: 'Office Life',
  },
  {
    id: 12,
    src: img('newsandevents/IMG_1484-Copy.jpg'),
    webp: img('newsandevents/IMG_1484-Copy.webp'),
    category: 'milestone' as NewsCategory,
    date: '2024-05-30',
    location: 'Global',
    title: 'Growth Milestone',
  },
  {
    id: 13,
    src: img('newsandevents/IMG_1481-Copy.jpg'),
    webp: img('newsandevents/IMG_1481-Copy.webp'),
    category: 'event' as NewsCategory,
    date: '2024-05-29',
    location: 'Islamabad',
    title: 'Team Session',
  },
  {
    id: 14,
    src: img('newsandevents/after-iftari-party.jpg'),
    webp: img('newsandevents/after-iftari-party.webp'),
    category: 'event' as NewsCategory,
    date: '2024-05-28',
    location: 'Lahore',
    title: 'After Iftari Gathering',
  },
  {
    id: 15,
    src: img('newsandevents/iftari-party.jpg'),
    webp: img('newsandevents/iftari-party.webp'),
    category: 'event' as NewsCategory,
    date: '2024-05-27',
    location: 'Lahore',
    title: 'Iftari Party',
  },
]
