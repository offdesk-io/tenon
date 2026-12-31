#!/usr/bin/env node
// Builds demo/step-slider.html: one self-contained page (JS and CSS inlined) bundled from dist/, so it opens
// straight from disk (file://) or any static host. Run after `npm run build`:  node demo/build.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, 'demo', '.build')

await build({
  root,
  configFile: false,
  logLevel: 'warn',
  plugins: [tailwindcss()],
  build: {
    outDir: out,
    emptyOutDir: true,
    minify: true,
    assetsInlineLimit: Number.MAX_SAFE_INTEGER, // the fonts inline as data URLs
    cssCodeSplit: false,
    rollupOptions: {
      input: path.join(root, 'demo', 'step-slider.entry.tsx'),
      output: { format: 'iife', name: 'StepSliderDemo', entryFileNames: 'step-slider.js', assetFileNames: 'assets/[name][extname]' },
    },
  },
})

const js = fs.readFileSync(path.join(out, 'step-slider.js'), 'utf8').replaceAll('</script', '<\\/script')
const cssDir = path.join(out, 'assets')
const cssFile = fs.readdirSync(cssDir).find((f) => f.endsWith('.css'))
const css = cssFile ? fs.readFileSync(path.join(cssDir, cssFile), 'utf8') : ''

const html = `<!doctype html>
<html lang="en" class="theme-offdesk light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Step slider on a phone — Tenon prototype</title>
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>
`
fs.writeFileSync(path.join(root, 'demo', 'step-slider.html'), html)
fs.rmSync(out, { recursive: true, force: true })
console.log(`wrote demo/step-slider.html (${(html.length / 1024).toFixed(0)} KiB, self-contained)`)
