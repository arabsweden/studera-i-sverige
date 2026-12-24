import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { matches, suggest, daysBetween, type Answers } from '../src/lib.ts'

const load = (n: string) => JSON.parse(readFileSync(new URL(`../src/data/${n}`, import.meta.url), 'utf8'))
const sources = load('sources.json') as { id: string; url: string }[]
const ids = new Set(sources.map((s) => s.id))
const paths = load('paths.json') as { id: string; where: string[] }[]

test('لكل سجل مصدر معروف وتاريخ تحقق', () => {
  for (const f of readdirSync(new URL('../src/data', import.meta.url))) {
    if (f === 'glossary.json') continue
    for (const r of load(f)) {
      assert.match(r.verified, /^\d{4}-\d\d-\d\d$/, f)
      if (f !== 'sources.json') { assert.ok(r.sources.length, f); r.sources.forEach((s: string) => assert.ok(ids.has(s), `${f}: ${s}`)) }
    }
  }
  sources.forEach((s) => assert.equal(new URL(s.url).protocol, 'https:'))
  assert.equal(ids.size, sources.length)
})
test('مسارات المهن والروابط الداخلية موجودة', () => {
  const p = new Set(paths.map((x) => x.id))
  for (const o of load('occupations.json')) o.paths.forEach((x: string) => assert.ok(p.has(x), x))
  const code = ['Home', 'Pages', 'App'].map((f) => readFileSync(new URL(`../src/${f}.tsx`, import.meta.url), 'utf8')).join('')
  const pages = new Set([...code.matchAll(/^ {2}(\w+): \['/gm)].map((m) => m[1]))
  for (const m of code.matchAll(/href="#(\w+)"/g)) assert.ok(p.has(m[1]) || pages.has(m[1]), m[1])
})
test('البحث يتجاهل التشكيل والهمزات والحروف السويدية', () => {
  assert.ok(matches('اهليه', 'الأهلية')); assert.ok(matches('behorighet', 'Behörighet')); assert.ok(!matches('طب', 'هندسة'))
})
test('المساعد: من 1 إلى 3 مسارات صالحة لكل الإجابات', () => {
  let n = 0
  for (const place of ['inside', 'outside'] as const) for (const status of ['skip', 'se', 'eu', 'permanent', 'temporary', 'asylum', 'other'] as const)
    for (const education of ['none', 'basic', 'upper', 'vocational', 'bachelor', 'master'] as const) for (const swedish of ['none', 'sfi', 'good'] as const)
      for (const goal of ['language', 'job', 'upper', 'bachelor', 'master', 'phd', 'recognition'] as const) for (const remote of [true, false]) {
        const a: Answers = { place, status, education, swedish, goal, remote }
        const r = suggest(a); n++
        assert.ok(r.length >= 1 && r.length <= 3, JSON.stringify(a))
        for (const s of r) assert.ok(paths.find((p) => p.id === s.id)!.where.includes(place), JSON.stringify([a, s.id]))
      }
  assert.equal(n, 3528)
})
test('حساب الأيام', () => assert.equal(daysBetween('2026-12-24', '2027-01-15'), 22))
