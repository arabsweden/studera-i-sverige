import { dates } from './data'
import { daysBetween, localDay } from './lib'
import { arDate, Sources } from './ui'

type Stop = { id: string; t: string; sv?: string; x: number; y: number; line: 'in' | 'out' }
const stops: Stop[] = [
  { id: 'inside', t: 'أنا داخل السويد', x: 330, y: 32, line: 'in' },
  { id: 'sfi', t: 'تعلّم السويدية', sv: 'SFI', x: 330, y: 92, line: 'in' },
  { id: 'sva', t: 'السويدية بعد SFI', sv: 'SVA', x: 330, y: 152, line: 'in' },
  { id: 'komvux', t: 'إكمال الثانوية', sv: 'Komvux', x: 330, y: 212, line: 'in' },
  { id: 'yrkesvux', t: 'مهنة عبر البلدية', sv: 'Yrkesvux', x: 330, y: 302, line: 'in' },
  { id: 'yh', t: 'التعليم المهني العالي', sv: 'Yrkeshögskolan', x: 330, y: 362, line: 'in' },
  { id: 'outside', t: 'أنا خارج السويد', x: 30, y: 32, line: 'out' },
  { id: 'abroad', t: 'القبول والإقامة', x: 30, y: 122, line: 'out' },
  { id: 'university', t: 'الجامعة', sv: 'Universitet', x: 30, y: 302, line: 'out' },
  { id: 'phd', t: 'الدكتوراه', sv: 'Doktorand', x: 30, y: 362, line: 'out' },
]

function StudyMap() {
  return (
    <svg className="map" viewBox="0 0 360 470" role="group" aria-label="خريطة مسارات الدراسة في السويد">
      <path className="ln out" d="M30 32V392Q30 440 78 440H180" />
      <path className="ln in" d="M330 32V392Q330 440 282 440H180" />
      <path className="ln in thin" d="M330 212V236Q330 257 309 257H51Q30 257 30 278V302" />
      {stops.map((s) => {
        const right = s.line === 'in'
        const start = s.y === 32
        const tx = right ? s.x - 22 : s.x + 22
        return (
          <a key={s.id} href={`#${s.id}`} className={start ? 'start' : undefined}>
            <rect className="hit" x={right ? 184 : 4} y={s.y - 25} width="172" height="50" rx="6" />
            <circle cx={s.x} cy={s.y} r={start ? 13 : 9} />
            <text x={tx} y={s.sv ? s.y : s.y + 6} textAnchor={right ? 'start' : 'end'} direction="rtl">{s.t}</text>
            {s.sv && <text className="svt" x={tx} y={s.y + 17} textAnchor={right ? 'end' : 'start'} direction="ltr">{s.sv}</text>}
          </a>
        )
      })}
      <a href="#occupations" className="end">
        <rect x="112" y="416" width="136" height="48" rx="24" />
        <text x="180" y="446" textAnchor="middle" direction="rtl">المهنة والعمل</text>
      </a>
    </svg>
  )
}

export function NextDates({ all = false }: { all?: boolean }) {
  const today = localDay()
  const list = dates.filter((d) => (d.end ?? d.date) >= today).sort((a, b) => a.date.localeCompare(b.date))
  if (!list.length) return <p>انتهت المواعيد المسجلة هنا. راجع <a href="#sources">صفحة المصادر</a> للمواعيد الجديدة.</p>
  return (
    <ol className="dates">
      {(all ? list : list.slice(0, 4)).map((d) => {
        const n = daysBetween(today, d.date)
        return (
          <li key={d.id}>
            <time dateTime={d.date}>{arDate(d.date)}</time>
            <div><strong>{d.title}</strong><span>{d.round}</span></div>
            <b>{n > 1 ? `بعد ${n} ${n <= 10 ? 'أيام' : 'يومًا'}` : n === 1 ? 'غدًا' : n === 0 ? 'اليوم' : 'مفتوح الآن'}</b>
          </li>
        )
      })}
    </ol>
  )
}

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1 tabIndex={-1}>دليل الدراسة في السويد</h1>
            <p>اختر نقطة بدايتك، واتبع الخط حتى الجامعة أو المهنة. كل محطة تشرح الشروط وخطوات التقديم مع رابط الجهة الرسمية.</p>
            <a className="btn" href="#assistant">ساعدني أختار المسار</a>
          </div>
          <StudyMap />
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>أقرب المواعيد</h2>
            <p>مواعيد التقديم الجامعي المركزي ومنح المعهد السويدي. مواعيد YH وKomvux تحددها كل مدرسة أو بلدية.</p>
          </div>
          <div>
            <NextDates />
            <Sources ids={['ua_dates', 'si']} verified={dates[0].verified} />
          </div>
        </div>
      </section>
      <section className="yellow">
        <div className="wrap split">
          <h2>مكان سكنك وحده لا يحدد حقك في الدراسة</h2>
          <dl className="three">
            <div><dt>الجنسية</dt><dd>قد تحدد رسوم الدراسة، ورسم الطلب، وحاجتك إلى إقامة.</dd></div>
            <div><dt>نوع الإقامة</dt><dd>قد يحدد حقك في تمويل CSN وفي التعليم البلدي.</dd></div>
            <div><dt>الأهلية الدراسية</dt><dd>شهاداتك ولغتك وشروط البرنامج نفسه.</dd></div>
          </dl>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>ابحث عن شيء محدد</h2>
          <nav className="tools" aria-label="أدوات الدليل">
            <a href="#universities"><strong>الجامعات</strong>حسب المدينة والمجال واللغة</a>
            <a href="#occupations"><strong>المهن</strong>التعليم المطلوب والترخيص</a>
            <a href="#credentials"><strong>معادلة الشهادة</strong>متى تحتاج إليها ومن يقيّمها</a>
            <a href="#funding"><strong>التمويل والمنح</strong>CSN ومنح SI وميزانيتك</a>
            <a href="#documents"><strong>قائمة الوثائق</strong>جاهزة للتأشير والطباعة</a>
            <a href="#glossary"><strong>القاموس</strong>مصطلحات الدراسة بالسويدية</a>
          </nav>
        </div>
      </section>
    </>
  )
}
