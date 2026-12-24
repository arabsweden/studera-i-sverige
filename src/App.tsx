import { useEffect, useRef, useState, type ReactElement } from 'react'
import { paths } from './data'
import { Home } from './Home'
import { Assistant, Documents, Faq, Funding, Glossary, Inside, Occupations, Outside, PathPage, Search, SourcesPage, Universities } from './Pages'

const pages: Record<string, [string, () => ReactElement]> = {
  home: ['الرئيسية', () => <Home />],
  inside: ['داخل السويد', () => <Inside />],
  outside: ['خارج السويد', () => <Outside />],
  assistant: ['مساعد المسار', () => <Assistant />],
  universities: ['الجامعات', () => <Universities />],
  occupations: ['المهن', () => <Occupations />],
  funding: ['التمويل والمنح', () => <Funding />],
  documents: ['الوثائق', () => <Documents />],
  faq: ['أسئلة شائعة', () => <Faq />],
  glossary: ['القاموس', () => <Glossary />],
  sources: ['المصادر', () => <SourcesPage />],
  search: ['البحث', () => <Search />],
}
const read = () => location.hash.slice(1) || 'home'

export default function App() {
  const [route, setRoute] = useState(read)
  const [open, setOpen] = useState(false)
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)

  useEffect(() => {
    const go = () => { if (location.hash !== '#main') { setRoute(read()); setOpen(false) } }
    addEventListener('hashchange', go)
    return () => removeEventListener('hashchange', go)
  }, [])
  useEffect(() => {
    if (first.current) { first.current = false; return }
    scrollTo(0, 0)
    main.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true })
  }, [route])

  const p = paths.find((x) => x.id === route)
  const page = pages[route]
  return (
    <>
      <button type="button" className="skip" onClick={() => main.current?.querySelector<HTMLElement>('h1')?.focus()}>تخطَّ إلى المحتوى</button>
      <div className="top">
        <div className="wrap">
          <a className="brand" href="#home">دليل الدراسة في السويد<bdi lang="sv">Studera i Sverige</bdi></a>
          <a className="find" href="#search">بحث</a>
          <button type="button" className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'إغلاق' : 'القائمة'}</button>
          <nav id="nav" className={open ? 'open' : ''} aria-label="الأقسام">
            {Object.entries(pages).filter(([k]) => k !== 'search' && k !== 'home').map(([k, [t]]) => (
              <a key={k} href={`#${k}`} aria-current={route === k ? 'page' : undefined}>{t}</a>
            ))}
          </nav>
        </div>
      </div>
      <main ref={main} key={route}>{p ? <PathPage p={p} /> : page ? page[1]() : <Home />}</main>
      <footer>
        <div className="wrap">
          <p><strong>هذا موقع مستقل وليس جهة حكومية.</strong> لا يقدّم استشارة قانونية ولا يضمن قبولًا أو إقامة أو عملًا. الشروط والمبالغ والمواعيد تتغير، فراجع الجهة الرسمية قبل أن تقرر.</p>
          <p>من مبادرات عرب السويد، <bdi>RAED SHIHAB</bdi>. <a href="#sources">المصادر وتصحيح المعلومات</a></p>
        </div>
      </footer>
    </>
  )
}
