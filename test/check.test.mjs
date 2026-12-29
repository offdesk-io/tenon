// check.mjs flags hex colours, one-off sizes, v0 --tenon- variables and raw
// button/input/dialog markup, and passes findings listed in an allow file.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const root = path.resolve(new URL('..', import.meta.url).pathname)
const check = path.join(root, 'check.mjs')

function run(dir, allow) {
  try {
    const out = execFileSync('node', [check, dir, ...(allow ? [allow] : [])], { encoding: 'utf8' })
    return { code: 0, out }
  } catch (e) {
    return { code: e.status, out: (e.stdout ?? '') + (e.stderr ?? '') }
  }
}

test('a clean fixture passes, each rule fires, and the allow file absorbs them', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tenon-check-'))
  fs.writeFileSync(path.join(dir, 'Good.tsx'), `export const ok = <Button>Save</Button>\n`)
  const r0 = run(dir)
  assert.equal(r0.code, 0, r0.out)

  fs.writeFileSync(path.join(dir, 'Bad.tsx'), [
    `const c = '#ff0000'`,
    `<div className="text-[13px] w-[37px]">x</div>`,
    `<div style={{ '--tenon-old': '1' }}>x</div>`,
    `<div style={{ '--tenon-app-header-height': '3rem' }}>ok</div>`,
    `<button onClick={f}>Go</button><input /><div role="dialog">x</div>`,
  ].join('\n'))
  const r1 = run(dir)
  assert.equal(r1.code, 1)
  for (const rule of ['hex', 'size', 'v0-var', 'raw-markup']) assert.ok(r1.out.includes(`: ${rule} ::`), rule)
  assert.equal(r1.out.split(': v0-var ::').length - 1, 1, 'only --tenon-old fires, not --tenon-app-header-height')

  const allow = path.join(dir, 'allowed.txt')
  fs.writeFileSync(allow, r1.out.split('\n').filter((l) => l.startsWith('  ')).map((l) => l.trim()).join('\n') + '\n')
  const r2 = run(dir, allow)
  assert.equal(r2.code, 0, r2.out)
  assert.ok(r2.out.includes('4 allowed, 0 new'))

  fs.writeFileSync(path.join(dir, 'App.test.tsx'), `<button onClick={f}>raw in a test</button>\n`)
  const r3 = run(dir, allow)
  assert.equal(r3.code, 0, r3.out + 'raw markup in test files is exempt')
})
