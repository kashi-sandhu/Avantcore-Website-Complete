/** Shared SEO page list for sitemap + static HTML prerender (crawlers / social previews). */
export const SITE_URL = 'https://avantcoretech.com'
export const SITE_NAME = 'AVANTCORE Technologies'
export const DEFAULT_IMAGE = `${SITE_URL}/images/banners/page-services.jpg`

export const services = [
  ['digital-consulting', 'Digital Consulting & Strategy', 'Transform your business with strategic digital initiatives. Comprehensive strategies to modernize operations and drive measurable outcomes.', `${SITE_URL}/images/Digital%20Consulting.jpg`],
  ['digital-commerce', 'Digital Commerce', 'Build scalable e-commerce platforms that drive engagement, conversion, and seamless omnichannel shopping experiences.', `${SITE_URL}/images/pexels-n-voitkevich-6214477.jpg`],
  ['business-apps', 'Business Applications', 'Custom enterprise applications tailored to your processes, integrating with existing systems to unlock productivity.', `${SITE_URL}/images/Custom%20Software%20Development.jpg`],
  ['data-modernization', 'Data Modernization', 'Modernize legacy data platforms into scalable, cloud-ready architectures for faster, trusted insight.', `${SITE_URL}/images/Data%20Management%20And%20Analytics.jpg`],
  ['advanced-analytics', 'Advanced Analytics', 'Advanced analytics that surface insights, forecast trends, and support confident enterprise decisions.', `${SITE_URL}/images/Advanced%20Analytics.jpg`],
  ['connected-intelligence', 'Connected Intelligence', 'Connect systems, teams, and data into an intelligent operating layer that accelerates decision cycles.', `${SITE_URL}/images/advanced-analytics.jpg`],
  ['data-management', 'Data Management', 'Trusted data foundations with governance, integration, and quality for accurate, secure information.', `${SITE_URL}/images/Data%20Management%20And%20Analytics.jpg`],
  ['generative-ai', 'Generative AI', 'Apply generative AI safely to automate workflows, improve experiences, and unlock productivity.', `${SITE_URL}/images/Advanced%20Analytics.jpg`],
  ['cloud-migration', 'Cloud Operations & Migration', 'Plan, migrate, and optimize cloud workloads for performance, resilience, and cost efficiency.', `${SITE_URL}/images/Cloud%20Solutions.jpg`],
  ['cloud-development', 'Cloud Development & Integration', 'Cloud-native applications and integrations that scale with demand and connect to your stack.', `${SITE_URL}/images/Cloud%20Solutions.jpg`],
  ['managed-services', 'Managed Services', 'Proactive managed services for monitoring, support, maintenance, and continuous improvement.', `${SITE_URL}/images/Training%20And%20Support.jpg`],
  ['infrastructure', 'Digital Infrastructure Services', 'Reliable architecture, networking, and platform services that support growth and continuity.', `${SITE_URL}/images/Application%20Integration.jpg`],
  ['security', 'Security', 'Protect enterprise environments with practical security architecture, controls, and monitoring.', `${SITE_URL}/images/Security.jpg`],
  ['emerging-tech', 'Emerging Technologies', 'Adopt emerging technologies with clear use cases, pilots, and production-ready delivery.', `${SITE_URL}/images/Digital%20Consulting.jpg`],
  ['bps', 'Business Process Services', 'Streamline operations with business process services that improve efficiency and service quality.', `${SITE_URL}/images/Training%20And%20Support.jpg`],
]

export const products = [
  ['cloud-billing-manager', 'Cloud Billing Manager', 'Cloud billing management for modern subscription and usage-based operations with accurate invoicing and revenue visibility.', `${SITE_URL}/images/cloud_billing_manager.jpg`],
  ['inventooly', 'Inventooly – Smart Inventory Suite', 'Smart inventory suite for stock control, purchase orders, warehouse tracking, and real-time inventory visibility.', `${SITE_URL}/images/inventooly.jpg`],
  ['crm', 'AVANTCORE CRM', 'Customer relationship management built for sales pipelines, engagement tracking, and lasting client relationships.', `${SITE_URL}/images/crm_product.jpg`],
  ['workforce', 'AVANTCORE Workforce', 'Complete workforce and HRMS platform for payroll, attendance, performance, and employee lifecycle management.', `${SITE_URL}/images/hrms.jpg`],
  ['erp-suite', 'AVANTCORE ERP Suite', 'End-to-end ERP suite that unifies finance, operations, inventory, and reporting in one enterprise platform.', `${SITE_URL}/images/ERP.jpg`],
  ['data-intelligence', 'AVANTCORE Data Intelligence Suite', 'Turn enterprise data into actionable intelligence with analytics, dashboards, and decision-ready insights.', `${SITE_URL}/images/advanced-analytics.jpg`],
  ['digital-growth', 'AVANTCORE Digital Growth Suite', 'Accelerate digital growth with connected commerce, automation, and customer experience capabilities.', `${SITE_URL}/images/pexels-n-voitkevich-6214477.jpg`],
]

export const jobs = [
  ['frontend-developer', 'Frontend Developer', 'React, Vue, Angular, TypeScript'],
  ['backend-developer', 'Backend Developer', 'Node.js, Python, Java, API'],
  ['fullstack-developer', 'Full Stack Developer', 'Frontend, Backend, Databases'],
  ['devops-engineer', 'DevOps Engineer', 'Cloud, Docker, Kubernetes, AWS'],
  ['qa-engineer', 'QA Engineer', 'Testing, Automation, Quality Assurance'],
  ['sales-executive', 'Sales Executive', 'Sales, Client Relations, CRM'],
]

function clip(text, max = 155) {
  const clean = String(text).replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const sliced = clean.slice(0, max - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  return `${sliced.slice(0, lastSpace > 80 ? lastSpace : max - 1).trim()}…`
}

function crumbs(...items) {
  return [{ name: 'Home', path: '/' }, ...items]
}

function page(path, title, description, image = DEFAULT_IMAGE, priority = '0.7', changefreq = 'monthly', breadcrumbs = crumbs(), schema = 'page') {
  return {
    path,
    title: path === '/' ? `${SITE_NAME} | Driving Innovation, Delivering Excellence` : `${title} | ${SITE_NAME}`,
    description: clip(description),
    image,
    imageAlt: title,
    priority,
    changefreq,
    breadcrumbs,
    schema,
  }
}

export const pages = [
  page(
    '/',
    SITE_NAME,
    'Enterprise software and IT consulting from AVANTCORE — ERP, CRM, HCM, BI, GIS, cloud, and digital transformation for organizations in the US, UK, KSA, and Pakistan.',
    DEFAULT_IMAGE,
    '1.0',
    'weekly',
    crumbs(),
    'home',
  ),
  page(
    '/about',
    'About Us',
    'Discover AVANTCORE Technologies — our mission, vision, leadership, and delivery model for enterprise software across the US, UK, KSA, and Pakistan.',
    `${SITE_URL}/images/about/banner.jpg`,
    '0.8',
    'monthly',
    crumbs({ name: 'About', path: '/about' }),
    'about',
  ),
  page(
    '/services',
    'IT Services & Digital Solutions',
    'Browse AVANTCORE IT services: digital strategy, cloud migration, data modernization, analytics, AI, managed services, infrastructure, and cybersecurity.',
    `${SITE_URL}/images/banners/page-services.jpg`,
    '0.9',
    'weekly',
    crumbs({ name: 'Services', path: '/services' }),
    'services',
  ),
  ...services.map(([id, title, desc, image]) =>
    page(
      `/services/${id}`,
      title,
      desc,
      image || `${SITE_URL}/images/banners/page-services.jpg`,
      '0.7',
      'monthly',
      crumbs({ name: 'Services', path: '/services' }, { name: title, path: `/services/${id}` }),
      'service',
    ),
  ),
  page(
    '/products',
    'Enterprise Software Products',
    'Explore AVANTCORE products — Cloud Billing Manager, Inventooly, CRM, Workforce, ERP Suite, Data Intelligence, and digital growth platforms.',
    `${SITE_URL}/images/banners/page-products.jpg`,
    '0.9',
    'weekly',
    crumbs({ name: 'Products', path: '/products' }),
    'products',
  ),
  ...products.map(([id, title, desc, image]) =>
    page(
      `/products/${id}`,
      title,
      desc,
      image || `${SITE_URL}/images/banners/page-products.jpg`,
      '0.75',
      'monthly',
      crumbs({ name: 'Products', path: '/products' }, { name: title, path: `/products/${id}` }),
      'product',
    ),
  ),
  page(
    '/career',
    'Careers & Open Roles',
    'Build your career at AVANTCORE Technologies. Open roles in frontend, backend, full stack, DevOps, QA, and sales.',
    `${SITE_URL}/images/banners/page-career.jpg`,
    '0.7',
    'weekly',
    crumbs({ name: 'Careers', path: '/career' }),
    'career',
  ),
  ...jobs.map(([id, title, skills]) =>
    page(
      `/career/${id}`,
      `${title} Job`,
      `Apply for the ${title} role (Full-time) at AVANTCORE Technologies. Skills: ${skills}.`,
      `${SITE_URL}/images/banners/page-career.jpg`,
      '0.6',
      'weekly',
      crumbs({ name: 'Careers', path: '/career' }, { name: title, path: `/career/${id}` }),
      'job',
    ),
  ),
  page(
    '/news-events',
    'News & Events',
    'AVANTCORE Technologies News & Events — company highlights, celebrations, team moments, and milestones from our offices in the UK and Pakistan.',
    `${SITE_URL}/images/newsandevents/latest1.jpg`,
    '0.75',
    'weekly',
    crumbs({ name: 'News & Events', path: '/news-events' }),
    'news',
  ),
  page(
    '/contact',
    'Contact Us',
    'Contact AVANTCORE Technologies for a free consultation or proposal. Offices in London, UK and Lahore, Pakistan.',
    `${SITE_URL}/images/banners/page-contact.jpg`,
    '0.8',
    'monthly',
    crumbs({ name: 'Contact', path: '/contact' }),
    'contact',
  ),
]

export function absoluteUrl(path) {
  if (!path || path === '/') return `${SITE_URL}/`
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
