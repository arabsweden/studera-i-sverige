/** تطبيع عربي/لاتيني للبحث: يزيل التشكيل ويوحّد الألف والياء والتاء المربوطة والحروف السويدية. */
export function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .toLowerCase()
    .trim()
}

export function matches(query: string, ...fields: string[]): boolean {
  const hay = normalize(fields.join(' '))
  return normalize(query).split(/\s+/).every((w) => hay.includes(w))
}

export function localDay(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000)
}

export interface Answers {
  place: 'inside' | 'outside'
  status: 'skip' | 'se' | 'eu' | 'permanent' | 'temporary' | 'asylum' | 'other'
  education: 'none' | 'basic' | 'upper' | 'vocational' | 'bachelor' | 'master'
  swedish: 'none' | 'sfi' | 'good'
  goal: 'language' | 'job' | 'upper' | 'bachelor' | 'master' | 'phd' | 'recognition'
  remote: boolean
}
export interface Suggestion {
  id: string
  reasons: string[]
  checks: string[]
}

const degree = (e: Answers['education']) => e === 'bachelor' || e === 'master'
const upperPlus = (e: Answers['education']) => e !== 'none' && e !== 'basic'

/** قواعد محلية شفافة. تقترح مسارات للاستكشاف ولا تقرر الأهلية. */
export function suggest(a: Answers): Suggestion[] {
  const out: Suggestion[] = []
  const add = (id: string, reason: string, ...checks: string[]) => {
    if (out.length < 3 && !out.some((x) => x.id === id)) out.push({ id, reasons: [reason], checks })
  }
  const statusCheck =
    a.status === 'asylum'
      ? 'حقوق الدراسة لطالب اللجوء تختلف حسب المرحلة والمسار. اسأل الجهة قبل التقديم.'
      : a.status === 'skip'
        ? 'لم تحدد جنسيتك أو إقامتك، وقد تغيّر الشروط والرسوم والتمويل.'
        : a.status === 'temporary' || a.status === 'other'
          ? 'نوع إقامتك قد يؤثر في الرسوم وتمويل CSN.'
          : ''

  if (a.place === 'outside') {
    const free = a.status === 'se' || a.status === 'eu'
    if (a.goal === 'phd') {
      if (a.education === 'master') add('phd', 'لديك ماجستير، والدكتوراه تُطلب مباشرة من الجامعة.')
      else add('university', 'الدكتوراه تحتاج عادةً إلى مستوى متقدم، فالماجستير خطوة تسبقها.')
    }
    if (upperPlus(a.education))
      add(
        'university',
        degree(a.education) ? 'شهادتك الجامعية قد تفتح برامج الماجستير الدولية.' : 'شهادتك الثانوية هي نقطة البداية للبكالوريوس.',
        'شروط البرنامج واللغة في صفحة البرنامج نفسه.',
      )
    if (!free)
      add('abroad', 'تسكن خارج السويد، فتحتاج إلى خطة للقبول والرسوم والإقامة معًا.', a.remote ? 'إقامة الدراسة لا تُمنح لبرنامج عن بعد.' : '')
    if (!upperPlus(a.education)) add('university', 'هدف لاحق: تحتاج أولًا إلى ثانوية مكتملة في بلدك أو ما يعادلها.')
    if (a.education === 'master') add('phd', 'لديك ماجستير، ويمكنك متابعة إعلانات الدكتوراه المدفوعة.')
  } else {
    const weak = a.swedish !== 'good'
    const language = () =>
      a.swedish === 'none'
        ? add('sfi', 'بدأت من دون سويدية، وSFI هي بداية تعلّمها للبالغين.')
        : a.swedish === 'sfi' && add('sva', 'أنت في مستوى SFI، والخطوة التالية هي السويدية لغةً ثانية.')

    switch (a.goal) {
      case 'language':
        language()
        if (!weak) add('komvux', 'سويديتك جيدة، ويمكنك أخذ المستويات الثانوية في Komvux.')
        add('yrkesvux', 'يمكنك تعلّم اللغة مع مهنة في برنامج واحد.')
        add('folkhogskola', 'بيئة دراسة جماعية تساعد على ممارسة اللغة.')
        break
      case 'job':
        if (upperPlus(a.education) && !weak) add('yh', 'لديك ثانوية أو أكثر وسويدية جيدة، وYH قريب من سوق العمل.')
        add('yrkesvux', weak ? 'يمكن جمع المهنة مع دروس السويدية.' : 'تعليم مهني ثانوي عبر بلديتك.')
        if (weak) language()
        add('ny', 'شروط دخوله تبدأ من المرحلة الأساسية.', 'يشترط NY الإقامة في السويد، وبرامجه حضورية.')
        add('amu', 'إذا كنت مسجلًا باحثًا عن عمل، فقد يرشحك مكتب العمل لتدريب قصير.')
        break
      case 'upper':
        if (weak) language()
        add('komvux', 'المسار الأساسي للكبار لإكمال المواد الناقصة.')
        add('folkhogskola', 'بديل بتقييم عام بدل الدرجات.')
        break
      case 'recognition':
        add('credentials', 'هدفك معرفة ما تعادله شهادتك في السويد.', 'إذا كانت مهنتك منظمة فالجهة المختصة ليست UHR.')
        if (weak) language()
        if (degree(a.education)) add('university', 'قد تكمل شهادتك بمقررات أو ماجستير.')
        break
      case 'phd':
        if (a.education === 'master') add('phd', 'لديك ماجستير، وهو المدخل المعتاد إلى الدكتوراه.')
        else if (degree(a.education)) add('university', 'الماجستير خطوة تسبق الدكتوراه عادةً.')
        else add('komvux', 'ابدأ بالأهلية الثانوية ثم الجامعة.')
        break
      default:
        if (upperPlus(a.education))
          add(
            'university',
            a.goal === 'master' && !degree(a.education)
              ? 'الماجستير يحتاج إلى شهادة جامعية أولًا، فابدأ بالبكالوريوس.'
              : 'لديك مستوى يسمح ببدء البحث عن برنامج جامعي.',
            weak ? 'البرامج بالسويدية تحتاج إلى مستوى لغة موثّق؛ توجد برامج بالإنجليزية.' : '',
          )
        else add('komvux', 'تحتاج إلى إكمال الأهلية الثانوية قبل الجامعة.')
        if (weak) language()
        if (!upperPlus(a.education)) add('folkhogskola', 'طريق آخر إلى الأهلية الأساسية.')
        else if (!weak) add('yh', 'خيار عملي أقصر من الجامعة إذا أردت دخول السوق أسرع.')
    }
    if (degree(a.education) && a.goal !== 'language') add('credentials', 'معادلة شهادتك تساعد أصحاب العمل على فهمها.')
  }
  return out.map((s) => ({
    ...s,
    checks: [...s.checks, statusCheck, a.remote && s.id !== 'abroad' ? 'توفر الدراسة عن بعد يختلف من برنامج إلى آخر.' : ''].filter(Boolean),
  }))
}
