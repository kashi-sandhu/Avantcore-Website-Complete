import { careerJobs, company, detailedServices, newsEvents, productById, products, serviceById } from '../data/content'

export const SITE_URL = 'https://avantcoretech.com'
export const SITE_NAME = 'AVANTCORE Technologies'
export const SITE_TAGLINE = 'Driving Innovation, Delivering Excellence'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/banners/page-services.jpg`
export const DEFAULT_OG_ALT = 'AVANTCORE Technologies — enterprise software and IT consulting'

export type SchemaKind =
  | 'home'
  | 'about'
  | 'services'
  | 'service'
  | 'products'
  | 'product'
  | 'career'
  | 'job'
  | 'contact'
  | 'news'
  | 'page'

export type PageSeo = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  keywords?: string
  type?: 'website' | 'article' | 'profile'
  schema?: SchemaKind
  breadcrumbs?: { name: string; path: string }[]
  noindex?: boolean
}

const brandSuffix = 'AVANTCORE Technologies'

function clip(text: string, max = 155) {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const sliced = clean.slice(0, max - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  return `${sliced.slice(0, lastSpace > 80 ? lastSpace : max - 1).trim()}…`
}

function titleCaseBrand(pageTitle: string) {
  return `${pageTitle} | ${brandSuffix}`
}

export const defaultSeo: PageSeo = {
  title: `${SITE_NAME} | ${SITE_TAGLINE}`,
  description: clip(
    'Enterprise software and IT consulting from AVANTCORE — ERP, CRM, HCM, BI, GIS, cloud, and digital transformation for organizations in the US, UK, KSA, and Pakistan.',
  ),
  path: '/',
  keywords: 'enterprise software, ERP, CRM, HCM, BI analytics, GIS, cloud consulting, AVANTCORE Technologies',
  image: DEFAULT_OG_IMAGE,
  imageAlt: DEFAULT_OG_ALT,
  schema: 'home',
  breadcrumbs: [{ name: 'Home', path: '/' }],
}

export const staticPageSeo: Record<string, PageSeo> = {
  '/': defaultSeo,
  '/about': {
    title: titleCaseBrand('About Us'),
    description: clip(
      'Discover AVANTCORE Technologies — our mission, vision, leadership, and delivery model for enterprise software across the US, UK, KSA, and Pakistan.',
    ),
    path: '/about',
    keywords: 'about AVANTCORE, enterprise IT company, software company London Lahore',
    image: `${SITE_URL}/images/about/banner.jpg`,
    imageAlt: 'About AVANTCORE Technologies',
    schema: 'about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },
  '/services': {
    title: titleCaseBrand('IT Services & Digital Solutions'),
    description: clip(
      'Browse AVANTCORE IT services: digital strategy, cloud migration, data modernization, analytics, AI, managed services, infrastructure, and cybersecurity.',
    ),
    path: '/services',
    keywords: 'IT services, digital transformation, cloud migration, managed services, data analytics',
    image: `${SITE_URL}/images/banners/page-services.jpg`,
    imageAlt: 'AVANTCORE IT services',
    schema: 'services',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
  },
  '/products': {
    title: titleCaseBrand('Enterprise Software Products'),
    description: clip(
      'Explore AVANTCORE products — Cloud Billing Manager, Inventooly, CRM, Workforce, ERP Suite, Data Intelligence, and digital growth platforms.',
    ),
    path: '/products',
    keywords: 'ERP suite, CRM software, billing software, workforce management, Inventooly',
    image: `${SITE_URL}/images/banners/page-products.jpg`,
    imageAlt: 'AVANTCORE enterprise products',
    schema: 'products',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
    ],
  },
  '/career': {
    title: titleCaseBrand('Careers & Open Roles'),
    description: clip(
      'Build your career at AVANTCORE Technologies. Open roles in frontend, backend, full stack, DevOps, QA, and sales — join a global product team.',
    ),
    path: '/career',
    keywords: 'AVANTCORE careers, software jobs, DevOps jobs, QA engineer jobs',
    image: `${SITE_URL}/images/banners/page-career.jpg`,
    imageAlt: 'Careers at AVANTCORE Technologies',
    schema: 'career',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Careers', path: '/career' },
    ],
  },
  '/contact': {
    title: titleCaseBrand('Contact Us'),
    description: clip(
      'Contact AVANTCORE Technologies for a free consultation or proposal. Reach our London and Lahore offices, or message sales, support, and general inquiries.',
    ),
    path: '/contact',
    keywords: 'contact AVANTCORE, IT consultation, enterprise software inquiry',
    image: `${SITE_URL}/images/banners/page-contact.jpg`,
    imageAlt: 'Contact AVANTCORE Technologies',
    schema: 'contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  '/news-events': {
    title: titleCaseBrand('News & Events'),
    description: clip(
      'AVANTCORE Technologies News & Events — company highlights, celebrations, team moments, and milestones from our offices in the UK and Pakistan.',
    ),
    path: '/news-events',
    keywords:
      'AVANTCORE news, AVANTCORE events, company celebrations, team moments, milestones, Lahore office events, enterprise software company news',
    image: `${SITE_URL}/images/newsandevents/latest1.jpg`,
    imageAlt: 'AVANTCORE Technologies News & Events gallery',
    schema: 'news',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'News & Events', path: '/news-events' },
    ],
  },
}

const ABOUT_ALIASES = new Set(['/leadership', '/mission', '/vision', '/company'])

export function absoluteUrl(path: string) {
  if (!path) return SITE_URL
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${clean}`
}

export function resolveSeo(pathname: string): PageSeo {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (ABOUT_ALIASES.has(path)) return staticPageSeo['/about']
  if (path === '/news') return staticPageSeo['/news-events']
  if (staticPageSeo[path]) return staticPageSeo[path]

  const serviceMatch = path.match(/^\/services\/([^/]+)$/)
  if (serviceMatch) {
    const service = serviceById[serviceMatch[1]]
    if (service) {
      return {
        title: titleCaseBrand(service.title),
        description: clip(service.desc),
        path: `/services/${service.id}`,
        keywords: `${service.title}, AVANTCORE services, digital transformation`,
        image: absoluteUrl(service.image),
        imageAlt: service.title,
        schema: 'service',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.title, path: `/services/${service.id}` },
        ],
      }
    }
  }

  const productMatch = path.match(/^\/products\/([^/]+)$/)
  if (productMatch) {
    const product = productById[productMatch[1]]
    if (product) {
      return {
        title: titleCaseBrand(product.title),
        description: clip(product.desc),
        path: `/products/${product.id}`,
        keywords: `${product.title}, AVANTCORE products, enterprise software`,
        image: absoluteUrl(product.image),
        imageAlt: product.title,
        schema: 'product',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: product.title, path: `/products/${product.id}` },
        ],
      }
    }
  }

  const careerMatch = path.match(/^\/career\/([^/]+)$/)
  if (careerMatch) {
    const job = careerJobs.find((j) => j.id === careerMatch[1])
    if (job) {
      return {
        title: titleCaseBrand(`${job.title} Job`),
        description: clip(
          `Apply for the ${job.title} role (${job.type}) at AVANTCORE Technologies. Required skills: ${job.skills.join(', ')}.`,
        ),
        path: `/career/${job.id}`,
        keywords: `${job.title}, AVANTCORE careers, ${job.skills.slice(0, 3).join(', ')}`,
        image: `${SITE_URL}/images/banners/page-career.jpg`,
        imageAlt: `${job.title} career opportunity`,
        schema: 'job',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/career' },
          { name: job.title, path: `/career/${job.id}` },
        ],
      }
    }
    return {
      ...staticPageSeo['/career'],
      path,
      noindex: true,
    }
  }

  if (path === '/404') {
    return {
      title: titleCaseBrand('Page Not Found'),
      description: 'The page you requested could not be found on AVANTCORE Technologies.',
      path: '/404',
      noindex: true,
      schema: 'page',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Not Found', path: '/404' },
      ],
    }
  }

  return {
    title: titleCaseBrand('Page Not Found'),
    description: 'The page you requested could not be found on AVANTCORE Technologies.',
    path,
    noindex: true,
    schema: 'page',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  }
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${CSS.escape(key)}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${CSS.escape(rel)}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

function upsertJsonLd(id: string, data: Record<string, unknown> | null) {
  const existing = document.getElementById(id)
  if (!data) {
    existing?.remove()
    return
  }
  let el = existing as HTMLScriptElement | null
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: SITE_NAME,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/logo-avantcore-white.png`,
    },
    image: DEFAULT_OG_IMAGE,
    description: defaultSeo.description,
    email: company.email,
    telephone: company.phones[0],
    sameAs: [company.social.linkedin, company.social.facebook],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: company.sales,
        telephone: company.phones[0],
        areaServed: ['US', 'GB', 'SA', 'PK'],
        availableLanguage: ['English'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: company.support,
        telephone: company.phones[1],
        areaServed: ['US', 'GB', 'SA', 'PK'],
        availableLanguage: ['English'],
      },
    ],
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'Orega 4 Longwalk, Stockley Park',
        addressLocality: 'Uxbridge',
        postalCode: 'UB11 1FE',
        addressRegion: 'London',
        addressCountry: 'GB',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: '93-CCA, 1st Floor, Commercial Sector DD, DHA Phase 4',
        addressLocality: 'Lahore',
        addressCountry: 'PK',
      },
    ],
  }
}

function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  }
}

function pageEntitySchema(seo: PageSeo) {
  const url = absoluteUrl(seo.path)

  if (seo.schema === 'home') {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      name: seo.title,
      description: seo.description,
      url,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: absoluteUrl(seo.image || DEFAULT_OG_IMAGE),
      },
      mainEntity: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
      },
    }
  }

  if (seo.schema === 'services') {
    return {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: seo.title,
      description: seo.description,
      url,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: detailedServices.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Service',
            name: s.title,
            url: absoluteUrl(`/services/${s.id}`),
          },
        })),
      },
    }
  }

  if (seo.schema === 'products') {
    return {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: seo.title,
      description: seo.description,
      url,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: products.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: p.title,
            url: absoluteUrl(`/products/${p.id}`),
          },
        })),
      },
    }
  }

  if (seo.schema === 'career') {
    return {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: seo.title,
      description: seo.description,
      url,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: careerJobs.map((j, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'JobPosting',
            title: j.title,
            url: absoluteUrl(`/career/${j.id}`),
          },
        })),
      },
    }
  }

  if (seo.schema === 'news') {
    return {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      name: seo.title,
      description: seo.description,
      url,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: absoluteUrl(seo.image || DEFAULT_OG_IMAGE),
        caption: seo.imageAlt || 'AVANTCORE News & Events',
      },
      mainEntity: {
        '@type': 'ImageGallery',
        name: 'AVANTCORE News & Events Gallery',
        description: 'Company highlights, celebrations, and team moments from AVANTCORE Technologies.',
        numberOfItems: newsEvents.length,
        image: newsEvents.map((n) => ({
          '@type': 'ImageObject',
          contentUrl: absoluteUrl(n.src),
          name: n.title,
          description: `${n.title} — ${n.location}`,
          contentLocation: n.location,
        })),
      },
    }
  }

  if (seo.schema === 'service') {
    const id = seo.path.split('/').pop() || ''
    const service = serviceById[id]
    if (!service) return null
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: clip(service.desc, 300),
      url,
      image: absoluteUrl(service.image),
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: ['US', 'GB', 'SA', 'PK'],
      serviceType: service.title,
      category: 'Information Technology',
    }
  }

  if (seo.schema === 'product') {
    const id = seo.path.split('/').pop() || ''
    const product = productById[id]
    if (!product) return null
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: product.title,
      description: clip(product.desc, 300),
      url,
      image: absoluteUrl(product.image),
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      brand: {
        '@type': 'Brand',
        name: SITE_NAME,
      },
      provider: { '@id': `${SITE_URL}/#organization` },
    }
  }

  if (seo.schema === 'job') {
    const id = seo.path.split('/').pop() || ''
    const job = careerJobs.find((j) => j.id === id)
    if (!job) return null
    return {
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title: job.title,
      description: `AVANTCORE Technologies is hiring a ${job.title}. Employment type: ${job.type}. Skills: ${job.skills.join(', ')}. Apply via the careers contact form.`,
      identifier: {
        '@type': 'PropertyValue',
        name: SITE_NAME,
        value: job.id,
      },
      datePosted: '2026-08-01',
      validThrough: '2026-12-31',
      employmentType: 'FULL_TIME',
      hiringOrganization: {
        '@type': 'Organization',
        name: SITE_NAME,
        sameAs: SITE_URL,
        logo: `${SITE_URL}/images/logo-avantcore-white.png`,
      },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lahore',
          addressRegion: 'Punjab',
          addressCountry: 'PK',
        },
      },
      applicantLocationRequirements: {
        '@type': 'Country',
        name: 'Pakistan',
      },
      skills: job.skills.join(', '),
      directApply: false,
      url,
      applicationContact: {
        '@type': 'ContactPoint',
        email: company.sales,
        url: absoluteUrl(`/contact?intent=consultation&role=${encodeURIComponent(job.title)}`),
      },
    }
  }

  if (seo.schema === 'contact') {
    return {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: seo.title,
      description: seo.description,
      url,
      mainEntity: { '@id': `${SITE_URL}/#organization` },
    }
  }

  if (seo.schema === 'about') {
    return {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: seo.title,
      description: seo.description,
      url,
      mainEntity: { '@id': `${SITE_URL}/#organization` },
    }
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    name: seo.title,
    description: seo.description,
    url,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: absoluteUrl(seo.image || DEFAULT_OG_IMAGE),
    },
  }
}

export function applySeo(seo: PageSeo) {
  const title = seo.title
  const description = clip(seo.description)
  const url = absoluteUrl(seo.path)
  const image = absoluteUrl(seo.image || DEFAULT_OG_IMAGE)
  const imageAlt = seo.imageAlt || DEFAULT_OG_ALT
  const keywords = seo.keywords || defaultSeo.keywords || ''
  const crumbs = seo.breadcrumbs?.length ? seo.breadcrumbs : [{ name: 'Home', path: '/' }]

  document.title = title
  document.documentElement.lang = 'en'

  upsertMeta('name', 'description', description)
  upsertMeta('name', 'keywords', keywords)
  upsertMeta(
    'name',
    'robots',
    seo.noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  )
  upsertMeta('name', 'googlebot', seo.noindex ? 'noindex, nofollow' : 'index, follow')
  upsertMeta('name', 'author', SITE_NAME)
  upsertMeta('name', 'application-name', SITE_NAME)
  upsertMeta('name', 'theme-color', '#0f1c33')
  upsertMeta('name', 'format-detection', 'telephone=no')
  upsertLink('canonical', url)

  upsertMeta('property', 'og:type', seo.type || 'website')
  upsertMeta('property', 'og:site_name', SITE_NAME)
  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:url', url)
  const imageType = image.toLowerCase().endsWith('.png')
    ? 'image/png'
    : image.toLowerCase().endsWith('.webp')
      ? 'image/webp'
      : 'image/jpeg'

  upsertMeta('property', 'og:image', image)
  upsertMeta('property', 'og:image:secure_url', image)
  upsertMeta('property', 'og:image:alt', imageAlt)
  upsertMeta('property', 'og:image:type', imageType)
  upsertMeta('property', 'og:image:width', '1200')
  upsertMeta('property', 'og:image:height', '630')
  upsertMeta('property', 'og:locale', 'en_US')

  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', description)
  upsertMeta('name', 'twitter:image', image)
  upsertMeta('name', 'twitter:image:alt', imageAlt)

  upsertMeta('name', 'geo.region', 'GB-LND')
  upsertMeta('name', 'geo.placename', 'London')
  upsertMeta('name', 'ICBM', '51.5074, -0.1278')

  const setHreflang = (hreflang: string, href: string) => {
    let el = document.head.querySelector(
      `link[rel="alternate"][hreflang="${hreflang}"]`,
    ) as HTMLLinkElement | null
    if (!el) {
      el = document.createElement('link')
      el.rel = 'alternate'
      el.hreflang = hreflang
      document.head.appendChild(el)
    }
    el.href = href
  }
  setHreflang('en', url)
  setHreflang('x-default', url)

  upsertJsonLd('seo-organization', organizationSchema())
  upsertJsonLd('seo-website', {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  })
  upsertJsonLd('seo-breadcrumbs', breadcrumbSchema(crumbs))
  upsertJsonLd('seo-entity', pageEntitySchema(seo))
}
