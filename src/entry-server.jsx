import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import { AppRoutes } from './App.jsx'
import { SERVICE_TABS } from './data/services'

// Các URL được prerender ra HTML tĩnh (dùng cho cả sitemap).
export const PRERENDER_ROUTES = [
  '/',
  '/dich-vu',
  '/thu-vien',
  '/lien-he',
  ...SERVICE_TABS.flatMap((tab) => [
    `/dich-vu/${tab.slug}`,
    ...Object.keys(tab.brandLanding || {}).map(
      (brandId) => `/dich-vu/${tab.slug}/${brandId}`
    ),
  ]),
]

export function render(url) {
  // Gắn base path (/AutoLP) vào href nội bộ để link trong HTML tĩnh trỏ đúng khi deploy subpath
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'
  const location = basename === '/' ? url : `${basename}${url}`
  const helmetContext = {}
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter basename={basename} location={location}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  )
  const { helmet } = helmetContext
  const head = helmet
    ? [
        helmet.title.toString(),
        helmet.meta.toString(),
        helmet.link.toString(),
        helmet.script.toString(),
      ]
        .filter(Boolean)
        .join('\n    ')
    : ''
  return { html, head }
}
