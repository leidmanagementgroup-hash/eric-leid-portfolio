import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Content Security Policy for the built site: everything is served from the same
// origin, nothing is fetched from third parties. Inline style attributes stay
// allowed because React and the animation libraries write them. Added only at
// build time: the dev server injects an inline script for hot reload.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const contentSecurityPolicy = (): Plugin => ({
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: html =>
    html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
})

// The hero is set in Archivo. Without a preload the browser finds the font only
// after the stylesheet has arrived, so the display name can swap fonts late.
// Only the Latin subset is preloaded: the other subsets load on demand.
const preloadDisplayFont = (): Plugin => {
  let base = '/'
  return {
    name: 'preload-display-font',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(_html, context) {
        const font = Object.keys(context.bundle ?? {}).find(name => /archivo-latin-wdth-normal-[\w-]+\.woff2$/.test(name))
        if (!font) return []
        return [{ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: base + font, crossorigin: '' }, injectTo: 'head' }]
      },
    },
  }
}

// GitHub Pages is a static host. Every app route gets its own copy of index.html
// (dist/curriculum/index.html, dist/progetti/<slug>/index.html), so a direct link
// answers 200 and loads the app, which then routes it. Any other path falls back
// to 404.html, the same app, which shows the "not found" page.
const staticRoutes = (): Plugin => ({
  name: 'static-routes',
  apply: 'build',
  closeBundle() {
    const root = import.meta.dirname
    const index = path.resolve(root, 'dist/index.html')
    const projects = readFileSync(path.resolve(root, 'src/data/projects.ts'), 'utf8')
    const slugs = [...projects.matchAll(/^\s{4}slug: '([a-z0-9-]+)'/gm)].map(match => match[1])
    for (const route of ['curriculum', ...slugs.map(slug => `progetti/${slug}`)]) {
      mkdirSync(path.resolve(root, 'dist', route), { recursive: true })
      copyFileSync(index, path.resolve(root, 'dist', route, 'index.html'))
    }
    copyFileSync(index, path.resolve(root, 'dist/404.html'))
  },
})

/** Sub-path of the published site: https://leidmanagementgroup-hash.github.io/eric-leid-portfolio/ */
const PAGES_BASE = '/eric-leid-portfolio/'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // Development stays on "/"; builds and `vite preview` use the GitHub Pages sub-path.
  base: command === 'build' || isPreview ? PAGES_BASE : '/',
  plugins: [react(), tailwindcss(), contentSecurityPolicy(), preloadDisplayFont(), staticRoutes()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  build: {
    rolldownOptions: {
      output: {
        // Long-lived vendor chunks: they change far less often than the site code,
        // so returning visitors keep them cached across deploys.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[/\\](react|react-dom|react-router|react-router-dom|scheduler)[/\\]/, priority: 3 },
            { name: 'gsap', test: /node_modules[/\\](gsap|@gsap)[/\\]/, priority: 2 },
            { name: 'motion', test: /node_modules[/\\](motion|motion-dom|motion-utils|framer-motion)[/\\]/, priority: 1 },
          ],
        },
      },
    },
  },
}))
