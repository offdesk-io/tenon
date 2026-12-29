// Every part and every CSS variable named in DESIGN.md must exist in v1:
// a part is a file in src/ (Tenon's own) or a name in DESIGN.md's "Still only in
// Binder" list; a variable is any `--...` token found in css/. Icons from
// @remixicon/react (Ri...) are allowed. Also: package.json ships DESIGN.md and docs/.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(new URL('..', import.meta.url).pathname)
const md = fs.readFileSync(path.join(root, 'DESIGN.md'), 'utf8')
const css = fs
  .readdirSync(path.join(root, 'css'))
  .filter((f) => f.endsWith('.css'))
  .map((f) => fs.readFileSync(path.join(root, 'css', f), 'utf8'))
  .join('\n')

const indexTs = fs.readFileSync(path.join(root, 'src', 'index.ts'), 'utf8')
const tenonParts = new Set(
  [...indexTs.matchAll(/export\s+(?:type\s+)?\{([^}]+)\}/gs)]
    .flatMap((m) => m[1].split(','))
    .map((s) => s.trim().replace(/^type\s+/, '').split(' as ').pop().trim())
    .filter((s) => /^[A-Z]/.test(s)),
)

const whichPart = md.split('## Which part do I use')[1] ?? ''
const binderOnlyBlock = whichPart.split('Still only in Binder')[1] ?? ''
const binderOnly = new Set([...binderOnlyBlock.matchAll(/`([A-Z][A-Za-z0-9]*)`/g)].map((m) => m[1]))

test('every part named in DESIGN.md exists in Tenon or is listed as Binder-only', () => {
  // PascalCase tokens only; ALL-CAPS tokens are Binder's class constants (STACK, LINK, ...).
  const named = [...md.matchAll(/`([A-Z][a-z][A-Za-z0-9]*)`/g)].map((m) => m[1])
  assert.ok(named.length > 20, 'DESIGN.md should name its parts')
  for (const p of named) {
    assert.ok(tenonParts.has(p) || binderOnly.has(p) || /^Ri[A-Z]/.test(p), `part named in DESIGN.md exists nowhere: ${p}`)
  }
})

test('every variable named in DESIGN.md exists in css/', () => {
  const vars = [...md.matchAll(/`(--[a-z0-9-]+)`/g)].map((m) => m[1])
  assert.ok(vars.length > 10, 'DESIGN.md should name its variables')
  for (const v of vars) {
    assert.ok(css.includes(v), `variable named in DESIGN.md is not in css/: ${v}`)
  }
})

test('package.json ships DESIGN.md and docs/ to every app that installs Tenon', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
  assert.ok(pkg.files.includes('DESIGN.md'), 'DESIGN.md in files')
  assert.ok(pkg.files.includes('docs'), 'docs in files')
})
