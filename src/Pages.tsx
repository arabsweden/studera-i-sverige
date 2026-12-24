import { useMemo, useState } from 'react'
import { documents, facts, faq, glossary, occupations, path, paths, scholarships, sources, universities, type Path } from './data'
import { matches, suggest, type Answers } from './lib'
import { arDate, Chips, CopyButton, PageHead, PathRow, Sources, Sv } from './ui'
import { NextDates } from './Home'

const Facts = ({ ids }: { ids: string[] }) => (
  <div className="facts">
    {ids.map((id) => {
      const f = facts.find((x) => x.id === id)!
      return (
        <section key={id}>
          <h3>{f.title}</h3>
          <p className="big">{f.value}</p>
          <p>{f.note}</p>
          <Sources ids={f.sources} verified={f.verified} />
        </section>
      )
    })}
  </div>
)

export function Inside() {
  const group = (t: string, ids: string[]) => (
    <section className="group"><h2>{t}</h2><div>{ids.map((id) => <PathRow key={id} p={path(id)} />)}</div></section>
  )
  return (
    <>
      <PageHead title="أنا داخل السويد">ابدأ من هدفك اليوم. حقك في كل مسار يتوقف على إقامتك وشهاداتك، والجهة نفسها هي من تقرر.</PageHead>
      <div className="wrap body">
        {group('أريد اللغة أو إكمال الثانوية', ['sfi', 'sva', 'komvux', 'folkhogskola'])}
        {group('أريد مهنة', ['yrkesvux', 'ny', 'yh', 'amu'])}
        {group('أريد الجامعة أو لدي شهادة', ['university', 'phd', 'credentials'])}
      </div>
    </>
  )
}

export function Outside() {
  return (
    <>
      <PageHead title="أنا خارج السويد">القبول والرسوم والإقامة ثلاث خطوات منفصلة. نجاح واحدة لا يضمن الأخرى.</PageHead>
      <div className="wrap body">
        <section className="group"><h2>اختر المستوى</h2><div>{['abroad', 'university', 'phd'].map((id) => <PathRow key={id} p={path(id)} />)}</div></section>
        <section><h2>المواعيد القادمة</h2><NextDates all /><Sources ids={['ua_dates', 'si', 'si_stem']} verified="2026-12-24" /></section>
        <section><h2>المبالغ والقواعد</h2><Facts ids={['maint', 'permitfee', 'appfee', 'work']} /></section>
        <p className="next">للمنح وميزانية المعيشة، افتح <a href="#funding">التمويل والمنح</a>. ولأوراقك، افتح <a href="#documents">قائمة الوثائق</a>.</p>
      </div>
    </>
  )
}

export function PathPage({ p }: { p: Path }) {
  const jobs = occupations.filter((o) => o.paths.includes(p.id))
  return (
    <>
      <PageHead title={p.title}><Sv>{p.sv}</Sv></PageHead>
      <article className="wrap body detail">
        <p className="lead">{p.summary}</p>
        <section><h2>لمن هذا المسار؟</h2><ul>{p.who.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section><h2>خطوات التقديم</h2><ol className="steps">{p.steps.map((x) => <li key={x}>{x}</li>)}</ol></section>
        <section className="check"><h2>تحقق قبل أن تقدّم</h2><ul>{p.check.map((x) => <li key={x}>{x}</li>)}</ul></section>
        {p.id === 'credentials' && <p>للمهن التي تحتاج إلى ترخيص، افتح <a href="#occupations">دليل المهن</a>.</p>}
        {p.id === 'university' && <p>تصفّح <a href="#universities">الجامعات حسب المدينة والمجال</a>.</p>}
        {jobs.length > 0 && <p>مهن مرتبطة: {jobs.map((j) => j.title).join('، ')}. <a href="#occupations">افتح دليل المهن</a></p>}
        <Sources ids={p.sources} verified={p.verified} />
      </article>
    </>
  )
}

const uniq = (a: string[]) => [...new Set(a)].sort((x, y) => x.localeCompare(y, 'sv'))

export function Universities() {
  const [q, setQ] = useState('')
  const [city, setCity] = useState('')
  const [field, setField] = useState('')
  const [lang, setLang] = useState<'sv' | 'en'>('sv')
  const [mode, setMode] = useState<'campus' | 'distance'>('campus')
  const [level, setLevel] = useState<'b' | 'm' | 'd'>('b')
  const cities = useMemo(() => uniq(universities.flatMap((u) => u.city)), [])
  const fields = useMemo(() => uniq(universities.flatMap((u) => u.fields)), [])
  const list = universities.filter(
    (u) => (!q || matches(q, u.name, ...u.city, ...u.fields)) && (!city || u.city.includes(city)) && (!field || u.fields.includes(field)),
  )
  return (
    <>
      <PageHead title="الجامعات والكليات">ابحث عن المؤسسة هنا، ثم عن البرنامج في محرك البحث الرسمي.</PageHead>
      <div className="wrap body">
        <section>
          <h2>أين أبحث عن البرنامج؟</h2>
          <Chips label="المستوى" value={level} onChange={setLevel} options={[['b', 'بكالوريوس'], ['m', 'ماجستير'], ['d', 'دكتوراه']]} />
          <Chips label="لغة الدراسة" value={lang} onChange={setLang} options={[['sv', 'السويدية'], ['en', 'الإنجليزية']]} />
          <Chips label="نمط الدراسة" value={mode} onChange={setMode} options={[['campus', 'حضوري'], ['distance', 'عن بعد']]} />
          <div className="answer" aria-live="polite">
            {level === 'd' ? (
              <><p>إعلانات الدكتوراه تُنشر في موقع كل جامعة، والتقديم إليها مباشرة.</p><a className="btn" href="#phd">شروط الدكتوراه وخطواتها</a></>
            ) : lang === 'en' ? (
              <><p>ابحث في البوابة الدولية واختر {level === 'b' ? <Sv>Bachelor’s</Sv> : <Sv>Master’s</Sv>}{mode === 'distance' && <>، ثم خيار الدراسة عن بعد <Sv>Distance</Sv></>}.</p>
                {mode === 'distance' && <p>إقامة الدراسة لا تُمنح لبرنامج عن بعد.</p>}
                <a className="btn" href={sources.find((s) => s.id === 'ua_search')!.url} target="_blank" rel="noreferrer">افتح البحث الدولي</a></>
            ) : (
              <><p>ابحث وقارن في Studera.nu، واختر {level === 'b' ? <Sv>Grundnivå</Sv> : <Sv>Avancerad nivå</Sv>}{mode === 'distance' && <>، ثم <Sv>Distans</Sv></>}. التقديم يتم عبر Antagning.se.</p>
                <a className="btn" href={sources.find((s) => s.id === 'st_compare')!.url} target="_blank" rel="noreferrer">افتح بحث Studera.nu</a></>
            )}
          </div>
        </section>
        <section>
          <h2>المؤسسات</h2>
          <div className="filters">
            <label>الاسم<input id="uni-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="مثل Lund" /></label>
            <label>المدينة<select id="uni-city" value={city} onChange={(e) => setCity(e.target.value)}><option value="">كل المدن</option>{cities.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label>المجال<select id="uni-field" value={field} onChange={(e) => setField(e.target.value)}><option value="">كل المجالات</option>{fields.map((c) => <option key={c}>{c}</option>)}</select></label>
          </div>
          <p aria-live="polite">{list.length ? `النتائج: ${list.length}` : 'لا توجد مؤسسة بهذه الشروط. غيّر المدينة أو المجال.'}</p>
          <ul className="unis">
            {list.map((u) => (
              <li key={u.name}><strong><Sv>{u.name}</Sv></strong><Sv>{u.city.join(', ')}</Sv><span>{u.kind}</span><span className="fields">{u.fields.join('، ')}</span></li>
            ))}
          </ul>
          <p className="note">هذه أبرز المؤسسات وليست كلها. المدن والمجالات تصنيف تحريري تقريبي للتصفح؛ البرامج الفعلية في Studera.nu، وعناوين المؤسسات ومواقعها في القائمة الرسمية.</p>
          <Sources ids={['st_list', 'uka_list']} verified={universities[0].verified} />
        </section>
      </div>
    </>
  )
}

export function Occupations() {
  const [q, setQ] = useState('')
  const [area, setArea] = useState('')
  const list = occupations.filter((o) => (!q || matches(q, o.title, o.sv, o.area)) && (!area || o.area === area))
  return (
    <>
      <PageHead title="دليل المهن">من أين تدرس المهنة، وهل تحتاج إلى ترخيص قبل العمل.</PageHead>
      <div className="wrap body">
        <div className="filters">
          <label>المهنة<input id="job-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="مثل كهربائي أو Kock" /></label>
          <label>القطاع<select id="job-area" value={area} onChange={(e) => setArea(e.target.value)}><option value="">كل القطاعات</option>{[...new Set(occupations.map((o) => o.area))].map((a) => <option key={a}>{a}</option>)}</select></label>
        </div>
        {!list.length && <p aria-live="polite">لم نجد هذه المهنة. جرّب الاسم السويدي، أو ابحث في <a href="#sources">مؤشر المهن لدى Arbetsförmedlingen</a>.</p>}
        <div className="jobs">
          {list.map((o) => (
            <section key={o.id}>
              <h2>{o.title}</h2>
              <Sv>{o.sv}</Sv>
              <p className={o.regulated === 'yes' ? 'reg' : 'reg maybe'}>{o.regulated === 'yes' ? 'تحتاج إلى ترخيص أو اعتماد' : 'تحقق من شروط الترخيص'}</p>
              <p>{o.licence}</p>
              <p className="ways">طرق التعليم: {o.paths.map((id) => <a key={id} href={`#${id}`}>{path(id).title}</a>)}</p>
              <Sources ids={o.sources} verified={o.verified} />
            </section>
          ))}
        </div>
      </div>
    </>
  )
}

const costs = ['السكن', 'الطعام', 'المواصلات', 'الهاتف والإنترنت', 'الكتب والمواد', 'التأمين', 'مصاريف أخرى']
const nf = new Intl.NumberFormat('en-US')

export function Funding() {
  const [income, setIncome] = useState('')
  const [vals, setVals] = useState<Record<string, string>>({})
  const total = costs.reduce((s, c) => s + (Number(vals[c]) || 0), 0)
  const left = (Number(income) || 0) - total
  return (
    <>
      <PageHead title="التمويل والمنح">CSN لمن تنطبق عليه الشروط، والمنح لمن يتقدم إليها في وقتها.</PageHead>
      <div className="wrap body">
        <section>
          <h2>التمويل الدراسي من CSN</h2>
          <Facts ids={['csn']} />
          <p>غير المواطن السويدي يحتاج إلى أساس لحقه في التمويل. من الأمثلة لدى CSN: الإقامة الدائمة، وصفة اللاجئ، وبعض الروابط الأسرية، والعمل في السويد لمواطني EU/EES.</p>
          <Sources ids={['csn_out', 'csn_eu', 'csn_apply']} verified="2026-12-24" />
        </section>
        <section>
          <h2>المنح</h2>
          {scholarships.map((s) => <div className="grant" key={s.id}><h3>{s.id === 'uni' ? s.title : <Sv>{s.title}</Sv>}</h3><p>{s.text}</p><Sources ids={s.sources} verified={s.verified} /></div>)}
        </section>
        <section>
          <h2>احسب ميزانيتك الشهرية</h2>
          <p>أدخل أرقامك أنت بالكرونة. لا نضع أسعارًا افتراضية ولا نحفظ ما تكتبه.</p>
          <div className="budget">
            <label>الدخل أو التمويل<input id="b-income" inputMode="numeric" type="number" min="0" value={income} onChange={(e) => setIncome(e.target.value)} /></label>
            {costs.map((c, i) => <label key={c}>{c}<input id={`b-${i}`} inputMode="numeric" type="number" min="0" value={vals[c] ?? ''} onChange={(e) => setVals({ ...vals, [c]: e.target.value })} /></label>)}
          </div>
          <p className="total" aria-live="polite">المصاريف: <b>{nf.format(total)}</b> كرونة. {left >= 0 ? 'يبقى' : 'ينقصك'}: <b>{nf.format(Math.abs(left))}</b> كرونة</p>
          <p className="note">للمقارنة فقط: إقامة الدراسة طلبت 10,656 كرونة شهريًا على الأقل لطلبات 2026. هذا شرط إقامة، لا تقدير لتكلفة مدينتك.</p>
          <Sources ids={['mig_study']} verified="2026-12-24" />
        </section>
      </div>
    </>
  )
}

const start: Answers & { city: string } = { place: 'inside', status: 'skip', education: 'upper', swedish: 'none', goal: 'job', remote: false, city: '' }

export function Assistant() {
  const [a, set] = useState(start)
  const [done, setDone] = useState(false)
  const up = <K extends keyof typeof start>(k: K) => (v: (typeof start)[K]) => { set({ ...a, [k]: v }); setDone(false) }
  const results = suggest(a)
  return (
    <>
      <PageHead title="مساعد اختيار المسار">سبعة أسئلة، وحتى ثلاثة مسارات لتبدأ بها. إجاباتك تبقى في هذه الصفحة ولا تُحفظ.</PageHead>
      <div className="wrap body">
        <form className="quiz" onSubmit={(e) => { e.preventDefault(); setDone(true); requestAnimationFrame(() => document.getElementById('result')?.focus()) }}>
          <Chips label="أين تسكن الآن؟" value={a.place} onChange={up('place')} options={[['inside', 'داخل السويد'], ['outside', 'خارج السويد']]} />
          <Chips label="الجنسية أو الإقامة (اختياري)" value={a.status} onChange={up('status')} options={[['skip', 'أفضّل ألا أجيب'], ['se', 'جنسية سويدية'], ['eu', 'جنسية EU/EES أو سويسرا'], ['permanent', 'إقامة سويدية دائمة'], ['temporary', 'إقامة سويدية مؤقتة'], ['asylum', 'طالب لجوء'], ['other', 'غير ذلك']]} />
          <Chips label="أعلى مؤهل أنهيته" value={a.education} onChange={up('education')} options={[['none', 'أقل من المرحلة الأساسية'], ['basic', 'المرحلة الأساسية'], ['upper', 'الثانوية'], ['vocational', 'مهني بعد الثانوية'], ['bachelor', 'بكالوريوس'], ['master', 'ماجستير']]} />
          <Chips label="مستواك في السويدية" value={a.swedish} onChange={up('swedish')} options={[['none', 'مبتدئ'], ['sfi', 'في SFI أو أنهيتها'], ['good', 'جيد للدراسة']]} />
          <Chips label="هدفك الأول" value={a.goal} onChange={up('goal')} options={[['language', 'تعلّم اللغة'], ['job', 'مهنة وعمل'], ['upper', 'إكمال الثانوية'], ['bachelor', 'بكالوريوس'], ['master', 'ماجستير'], ['phd', 'دكتوراه'], ['recognition', 'معادلة شهادتي']]} />
          <Chips label="نمط الدراسة" value={a.remote ? 'r' : 'c'} onChange={(v) => up('remote')(v === 'r')} options={[['c', 'حضوري أو لا يهم'], ['r', 'عن بعد']]} />
          <label className="field">المدينة في السويد (اختياري)<input id="quiz-city" value={a.city} onChange={(e) => up('city')(e.target.value)} placeholder="مثل Södertälje" autoComplete="off" /></label>
          <button className="btn" type="submit">اعرض المسارات</button>
        </form>
        {done && (
          <section className="results" id="result" tabIndex={-1} aria-label="المسارات المقترحة">
            <h2>مسارات تستحق أن تبدأ بها</h2>
            <p>اقتراحات للاستكشاف. لا تعني أنك مؤهل قانونيًا أو أنك ستُقبل.</p>
            {results.map((r) => {
              const p = path(r.id)
              return (
                <article key={r.id}>
                  <h3><a href={`#${p.id}`}>{p.title}</a></h3>
                  <Sv>{p.sv}</Sv>
                  <p><b>لماذا؟</b> {r.reasons.join(' ')}</p>
                  <h4>كيف تبدأ</h4>
                  <ol>{p.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                  <h4>يحتاج إلى تحقق</h4>
                  <ul>{[...r.checks, ...p.check].map((c) => <li key={c}>{c}</li>)}</ul>
                  <Sources ids={p.sources} verified={p.verified} />
                </article>
              )
            })}
            {a.city && <p>في بحثك عن مدرسة أو بلدية، استخدم اسم المدينة: <Sv>{a.city}</Sv>. لتعليم الكبار ابحث عن <Sv>{`vuxenutbildning ${a.city}`}</Sv>.</p>}
          </section>
        )}
      </div>
    </>
  )
}

export function Faq() {
  return (
    <>
      <PageHead title="أسئلة شائعة" />
      <div className="wrap body narrow">
        {faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p><Sources ids={f.sources} verified={f.verified} /></details>)}
      </div>
    </>
  )
}

export function Glossary() {
  const [q, setQ] = useState('')
  const list = glossary.filter((g) => !q || matches(q, g.sv, g.ar))
  return (
    <>
      <PageHead title="قاموس الدراسة">المصطلحات التي ستراها في صفحات التقديم.</PageHead>
      <div className="wrap body">
        <div className="filters"><label>ابحث بالعربية أو السويدية<input id="glo-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="مثل behorighet أو أهلية" /></label></div>
        {!list.length && <p aria-live="polite">المصطلح غير موجود. جرّب جزءًا من الكلمة.</p>}
        <dl className="glossary">{list.map((g) => <div key={g.sv}><dt><Sv>{g.sv}</Sv></dt><dd>{g.ar}</dd></div>)}</dl>
        <p className="note">ترجمة توضيحية من فريق الدليل، وليست ترجمة رسمية.</p>
      </div>
    </>
  )
}

export function Documents() {
  const [id, setId] = useState(documents[0].id)
  const [ok, setOk] = useState<Record<string, boolean>>({})
  const d = documents.find((x) => x.id === id)!
  const framed = window.self !== window.top
  return (
    <>
      <PageHead title="قائمة الوثائق">اختر نوع الطلب وأشّر على ما جهّزته. لا ترفع أي وثيقة هنا.</PageHead>
      <div className="wrap body narrow">
        <Chips label="نوع الطلب" value={id} onChange={setId} options={documents.map((x) => [x.id, x.title] as const)} />
        <section className="sheet">
          <h2>{d.title}</h2>
          <ul>{d.items.map((x) => <li key={x}><label><input type="checkbox" checked={!!ok[id + x]} onChange={(e) => setOk({ ...ok, [id + x]: e.target.checked })} /><span>{x}</span></label></li>)}</ul>
          <p className="note">قائمة مساعدة. القائمة الملزمة هي التي تطلبها الجهة لحالتك.</p>
          <Sources ids={d.sources} verified={d.verified} />
        </section>
        <div className="actions">
          {!framed && <button type="button" className="btn" onClick={() => window.print()}>اطبع القائمة</button>}
          <CopyButton key={id} label="انسخ القائمة" text={`${d.title}\n${d.items.map((x) => `☐ ${x}`).join('\n')}`} />
        </div>
      </div>
    </>
  )
}

export function SourcesPage() {
  const orgs = [...new Set(sources.map((s) => s.org))]
  return (
    <>
      <PageHead title="المصادر وتصحيح المعلومات">كل معلومة هنا مرتبطة بصفحة رسمية وتاريخ تحقق. إذا اختلف الدليل عن المصدر، فاعتمد المصدر.</PageHead>
      <div className="wrap body">
        <section><h2>كيف نتحقق</h2><p>قرأنا محتوى معظم الصفحات، وعدّة روابط رسمية مُدرجة لم نقرأ محتواها بعد، وهي معلَّمة بوضوح. بعض الصفحات قُرئت من نسخة محفوظة حديثة، لذلك افتح الرابط قبل أي قرار.</p></section>
        <section><h2>وجدت خطأ؟</h2><p>انسخ النص التالي وأرسله إلى صفحة عرب السويد مع رابط المصدر الصحيح.</p>
          <CopyButton label="انسخ نموذج التصحيح" text={'تصحيح في دليل الدراسة في السويد\nالصفحة:\nالمعلومة الحالية:\nالتصحيح:\nرابط المصدر الرسمي:'} /></section>
        <section><h2>كل المصادر</h2>
          {orgs.map((o) => <div className="org" key={o}><h3><Sv>{o}</Sv></h3><ul>{sources.filter((s) => s.org === o).map((s) => <li key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a><span>{s.status === 'read' ? `قُرئ في ${arDate(s.verified)}` : 'رابط لم نقرأ محتواه بعد'}</span></li>)}</ul></div>)}
        </section>
      </div>
    </>
  )
}

export function Search() {
  const [q, setQ] = useState('')
  const hits = !q.trim() ? [] : [
    ...paths.filter((p) => matches(q, p.title, p.sv, p.summary, ...p.who)).map((p) => ({ k: p.id, h: p.id, t: p.title, d: p.sv, g: 'مسار' })),
    ...occupations.filter((o) => matches(q, o.title, o.sv, o.area)).map((o) => ({ k: 'o' + o.id, h: 'occupations', t: o.title, d: o.sv, g: 'مهنة' })),
    ...universities.filter((u) => matches(q, u.name, ...u.city)).map((u) => ({ k: u.name, h: 'universities', t: u.name, d: u.city.join(', '), g: 'مؤسسة' })),
    ...faq.filter((f) => matches(q, f.q, f.a)).map((f) => ({ k: f.q, h: 'faq', t: f.q, d: '', g: 'سؤال' })),
    ...glossary.filter((g) => matches(q, g.sv, g.ar)).map((g) => ({ k: 'g' + g.sv, h: 'glossary', t: g.ar, d: g.sv, g: 'مصطلح' })),
  ]
  return (
    <>
      <PageHead title="البحث في الدليل" />
      <div className="wrap body narrow">
        <div className="filters"><label>كلمة بالعربية أو السويدية<input id="search-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="مثل تمريض أو Komvux" /></label></div>
        <p aria-live="polite">{q.trim() && (hits.length ? `النتائج: ${hits.length}` : 'لا نتائج. جرّب كلمة أقصر أو الاسم السويدي.')}</p>
        <ul className="hits">{hits.map((h) => <li key={h.k}><a href={`#${h.h}`}><strong><bdi>{h.t}</bdi></strong>{h.d && <Sv>{h.d}</Sv>}<span>{h.g}</span></a></li>)}</ul>
      </div>
    </>
  )
}
