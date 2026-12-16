import { copyFileSync } from 'node:fs'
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

// GitHub Pages serves a project site from /<repo>/ and answers unknown paths
// with 404.html. Copying the app there lets a direct link to a case study
// (/eric-leid-portfolio/progetti/leid-ai) load the app, which then routes it.
const spaFallback = (): Plugin => ({
  name: 'spa-404-fallback',
  apply: 'build',
  closeBundle() {
    copyFileSync(path.resolve(import.meta.dirname, 'dist/index.html'), path.resolve(import.meta.dirname, 'dist/404.html'))
  },
})

/** Sub-path of the published site: https://leidmanagementgroup-hash.github.io/eric-leid-portfolio/ */
const PAGES_BASE = '/eric-leid-portfolio/'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // Development stays on "/"; builds and `vite preview` use the GitHub Pages sub-path.
  base: command === 'build' || isPreview ? PAGES_BASE : '/',
  plugins: [react(), tailwindcss(), contentSecurityPolicy(), spaFallback()],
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
