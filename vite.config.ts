import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { about, company, hero, services, whyChoose } from './lib/content'

const root = path.dirname(fileURLToPath(import.meta.url))

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Puts the page's real text and structured data into the first HTML response, so search
 * engines and AI crawlers that do not run scripts still receive the full content.
 * React replaces the #root contents as soon as it loads.
 */
function prerender(): Plugin {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${company.website}/#organization`,
    name: company.name,
    url: company.website,
    description:
      'Ruxin Consulting is an Addis Ababa firm that helps international companies establish, operate and grow in Ethiopia through investment consultancy, customs clearing, financial reporting, recruitment and legal advisory.',
    telephone: company.phone.replace(/\s/g, ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Fuad Building, Office no. 301, Bole Rwanda',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    areaServed: { '@type': 'Country', name: 'Ethiopia' },
    makesOffer: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, description: s.description },
    })),
  }

  const body = `
<div class="prerender" style="max-width:48rem;margin:0 auto;padding:2rem 1.25rem;font-family:system-ui,sans-serif;line-height:1.6;color:#1a1214">
  <h1>${esc(hero.headline.join(' '))}</h1>
  <p>${esc(hero.body)}</p>
  <h2>${esc(about.headline.join(' '))}</h2>
  <p>${esc(about.body)}</p>
  ${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n  ')}
  <h2>Services</h2>
  ${services.map((s) => `<h3>${esc(s.name)}</h3><p>${esc(s.description)}</p>`).join('\n  ')}
  <h2>${esc(whyChoose.headline.join(' '))}</h2>
  <p>${esc(whyChoose.body)}</p>
  ${whyChoose.items.map((i) => `<h3>${esc(i.title)}</h3><p>${esc(i.body)}</p>`).join('\n  ')}
  <h2>Contact</h2>
  <p>${esc(company.name)}, ${esc(company.location)}. Phone: ${esc(company.phone)}. Email: <a href="mailto:${esc(company.email)}">${esc(company.email)}</a></p>
</div>`

  return {
    name: 'ruxin-prerender',
    transformIndexHtml(html) {
      return html
        .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
        .replace('</head>', `    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerender()],
  resolve: {
    alias: {
      '@': root,
    },
  },
})
