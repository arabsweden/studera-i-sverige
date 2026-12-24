import { useState, type ReactNode } from 'react'
import { source, type Path } from './data'

const fmt = new Intl.DateTimeFormat('ar-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
export const arDate = (iso: string) => fmt.format(new Date(iso))

export const Sv = ({ children }: { children: ReactNode }) => (
  <bdi lang="sv" dir="ltr" className="sv">{children}</bdi>
)

export function Sources({ ids, verified }: { ids: string[]; verified: string }) {
  return (
    <div className="sources">
      <span>المصدر:</span>
      {ids.map((id) => {
        const s = source(id)
        return (
          <a key={id} href={s.url} target="_blank" rel="noreferrer">
            <bdi>{s.org}</bdi>: <bdi>{s.title}</bdi>
            {s.status === 'link' && <em> (رابط رسمي لم نقرأ محتواه بعد)</em>}
          </a>
        )
      })}
      <span className="when">تحققنا في {arDate(verified)}</span>
    </div>
  )
}

export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      <div className="wrap">
        <h1 tabIndex={-1}>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </header>
  )
}

export const PathRow = ({ p }: { p: Path }) => (
  <a className="path-row" href={`#${p.id}`}>
    <strong>{p.title}</strong>
    <Sv>{p.sv}</Sv>
    <span>{p.summary}</span>
  </a>
)

export function Chips<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void
}) {
  return (
    <fieldset className="chips">
      <legend>{label}</legend>
      {options.map(([v, t]) => (
        <label key={v}>
          <input type="radio" name={label} checked={value === v} onChange={() => onChange(v)} />
          <span>{t}</span>
        </label>
      ))}
    </fieldset>
  )
}

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, set] = useState('')
  return (
    <button
      type="button" className="btn ghost"
      onClick={() => navigator.clipboard.writeText(text).then(() => set('تم النسخ'), () => set('تعذّر النسخ، حدّد النص وانسخه يدويًا'))}
    >
      <span aria-live="polite">{state || label}</span>
    </button>
  )
}
