import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { absoluteUrl, DEFAULT_IMAGE, pages, SITE_NAME, SITE_URL } from './seo-pages.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dist = join(__dirname, '..', 'dist')

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function imageType(url) {
  const lower = String(url).toLowerCase()
  if (lower.includes('.png')) return 'image/png'
  if (lower.includes('.webp')) return 'image/webp'
  return 'image/jpeg'
}

function breadcrumbLd(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: (crumbs || []).map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  }
}

function pageEntityLd(page) {
  const url = absoluteUrl(page.path)
  const schema = page.schema || 'page'

  if (schema === 'about') {
    return {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: page.title,
      description: page.description,
      url,
      mainEntity: { '@id': `${SITE_URL}/#organization` },
    }
  }
  if (schema === 'contact') {
    return {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: page.title,
      description: page.description,
      url,
      mainEntity: { '@id': `${SITE_URL}/#organization` },
    }
  }
  if (schema === 'service') {
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.imageAlt || page.title,
      description: page.description,
      url,
      image: page.image,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: ['US', 'GB', 'SA', 'PK'],
      category: 'Information Technology',
    }
  }
  if (schema === 'product') {
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: page.imageAlt || page.title,
      description: page.description,
      url,
      image: page.image,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      brand: { '@type': 'Brand', name: SITE_NAME },
      provider: { '@id': `${SITE_URL}/#organization` },
    }
  }
  if (schema === 'job') {
    const title = String(page.imageAlt || page.title).replace(/ Job$/, '')
    return {
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title,
      description: page.description,
      url,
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
      employmentType: 'FULL_TIME',
      directApply: false,
    }
  }
  if (schema === 'news') {
    return {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      name: page.title,
      description: page.description,
      url,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: page.image,
        caption: page.imageAlt || 'AVANTCORE News & Events',
      },
      mainEntity: {
        '@type': 'ImageGallery',
        name: 'AVANTCORE News & Events Gallery',
        description: 'Company highlights, celebrations, and team moments from AVANTCORE Technologies.',
      },
    }
  }

  const type =
    schema === 'services' || schema === 'products' || schema === 'career'
      ? 'CollectionPage'
      : 'WebPage'

  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: page.title,
    description: page.description,
    url,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    primaryImageOfPage: { '@type': 'ImageObject', url: page.image },
  }
}

function injectHead(html, page, { noindex = false } = {}) {
  const url = absoluteUrl(page.path)
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const image = escapeHtml(page.image)
  const imageAlt = escapeHtml(page.imageAlt || page.title)
  const robots = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  const orgLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/logo-avantcore-white.png`,
    },
  })

  const webLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  })

  const crumbLd = JSON.stringify(breadcrumbLd(page.breadcrumbs || [{ name: 'Home', path: '/' }]))
  const pageLd = JSON.stringify(pageEntityLd(page))

  let out = html

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)

  const replaceMeta = (attr, key, content) => {
    const re = new RegExp(`<meta\\s+${attr}=["']${key}["'][^>]*>`, 'i')
    const tag = `<meta ${attr}="${key}" content="${content}" />`
    if (re.test(out)) out = out.replace(re, tag)
    else out = out.replace('</head>', `    ${tag}\n  </head>`)
  }

  replaceMeta('name', 'description', description)
  replaceMeta('name', 'robots', robots)
  replaceMeta('name', 'googlebot', noindex ? 'noindex, nofollow' : 'index, follow')
  replaceMeta('property', 'og:type', 'website')
  replaceMeta('property', 'og:title', title)
  replaceMeta('property', 'og:description', description)
  replaceMeta('property', 'og:url', escapeHtml(url))
  replaceMeta('property', 'og:image', image)
  replaceMeta('property', 'og:image:secure_url', image)
  replaceMeta('property', 'og:image:alt', imageAlt)
  replaceMeta('property', 'og:image:type', imageType(page.image))
  replaceMeta('property', 'og:image:width', '1200')
  replaceMeta('property', 'og:image:height', '630')
  replaceMeta('name', 'twitter:card', 'summary_large_image')
  replaceMeta('name', 'twitter:title', title)
  replaceMeta('name', 'twitter:description', description)
  replaceMeta('name', 'twitter:image', image)
  replaceMeta('name', 'twitter:image:alt', imageAlt)

  const canonical = `<link rel="canonical" href="${escapeHtml(url)}" />`
  if (/<link\s+rel=["']canonical["'][^>]*>/i.test(out)) {
    out = out.replace(/<link\s+rel=["']canonical["'][^>]*>/i, canonical)
  } else {
    out = out.replace('</head>', `    ${canonical}\n  </head>`)
  }

  out = out.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']en["'][^>]*>/i,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(url)}" />`,
  )
  out = out.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']x-default["'][^>]*>/i,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(url)}" />`,
  )

  out = out.replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '')
  const ld = `
    <script type="application/ld+json" id="seo-organization">${orgLd}</script>
    <script type="application/ld+json" id="seo-website">${webLd}</script>
    <script type="application/ld+json" id="seo-breadcrumbs">${crumbLd}</script>
    <script type="application/ld+json" id="seo-entity">${pageLd}</script>
`
  out = out.replace('</head>', `${ld}  </head>`)

  return out
}

function outPathFor(pagePath) {
  if (pagePath === '/') return join(dist, 'index.html')
  const clean = pagePath.replace(/^\//, '').replace(/\/$/, '')
  return join(dist, clean, 'index.html')
}

const template = readFileSync(join(dist, 'index.html'), 'utf8')
let count = 0

for (const page of pages) {
  const html = injectHead(template, page)
  const target = outPathFor(page.path)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, html)
  count += 1
}

const notFound = injectHead(
  template,
  {
    path: '/404',
    title: `Page Not Found | ${SITE_NAME}`,
    description: 'The page you requested could not be found on AVANTCORE Technologies.',
    image: DEFAULT_IMAGE,
    imageAlt: 'Page not found',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Not Found', path: '/404' },
    ],
    schema: 'page',
  },
  { noindex: true },
)
writeFileSync(join(dist, '404.html'), notFound)

console.log(`prerender-meta: wrote ${count} route HTML files + 404.html`)
