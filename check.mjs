#!/usr/bin/env node
// Tenon's style check. Apps run it through their own `npm run check`:
//
//   node node_modules/@tiagopedras/tenon/check.mjs <dir> [allowFile] [--write-allow <file>]
//
// It flags, in the scanned dir's .ts/.tsx/.css:
//   hex       a hex colour in a component file (.ts/.tsx; themes may hold them in css)
//   size      a one-off size utility like text-[13px] or w-[calc(...)] with a raw px/rem/em value
//   v0-var    a v0 `--tenon-*` variable, except --tenon-app-header-height
//   raw-markup  a plain <button>, <input>, <dialog> or role="dialog" in a component
//               (test files are exempt: they render raw markup on purpose)
//
// A finding's text is `<file>: <rule> :: <the line>` with no line number, so an allow
// file of today's accepted findings keeps passing while anything new fails.
// Exit 1 when any finding is not in the allow file.
import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const dir = args[0]
if (!dir || args.includes('--help')) {
  console.log('usage: node check.mjs <dir> [allowFile] [--write-allow <file>]')
  process.exit(dir ? 0 : 1)
}
const allowFile = args[1] && !args[1].startsWith('--') ? args[1] : null
const writeAllow = args.includes('--write-allow') ? args[args.indexOf('--write-allow') + 1] : null

const RULES = [
  ['hex', /#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/, ['.ts', '.tsx']],
  ['size', /\b[a-z-]+-\[[^\]]*\d+(?:\.\d+)?(?:px|rem|em)[^\]]*\]/, ['.tsx']],
  ['v0-var', /--tenon-(?!app-header-height\b)[a-z0-9-]*/i, ['.ts', '.tsx', '.css']],
  ['raw-markup', /<button[\s/>]|<input[\s/>]|<dialog[\s/>]|role=["']dialog["']/, ['.tsx']],
]

function walk(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === 'dist' || e.name.startsWith('.')) continue
    const p = path.join(d, e.name)
    if (e.isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}

const findings = []
for (const file of walk(dir)) {
  const ext = path.extname(file)
  const text = fs.readFileSync(file, 'utf8')
  const rel = path.relative(dir, file)
  for (const [rule, re, exts] of RULES) {
    if (!exts.includes(ext)) continue
    if (rule === 'raw-markup' && /\.test\.tsx$/.test(file)) continue
    for (const line of text.split('\n')) {
      if (re.test(line)) findings.push(`${rel}: ${rule} :: ${line.trim()}`)
    }
  }
}

const allowed = new Set(allowFile && fs.existsSync(allowFile) ? fs.readFileSync(allowFile, 'utf8').split('\n').filter(Boolean) : [])
const fresh = findings.filter((f) => !allowed.has(f))

if (writeAllow) {
  fs.writeFileSync(writeAllow, [...new Set(findings)].sort().join('\n') + '\n')
  console.log(`wrote ${new Set(findings).size} allowed findings to ${writeAllow}`)
}

console.log(`${findings.length - fresh.length} allowed, ${fresh.length} new`)
for (const f of fresh.sort()) console.log('  ' + f)
process.exit(fresh.length ? 1 : 0)
