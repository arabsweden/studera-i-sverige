// يولّد DATA_SOURCES.md من src/data/sources.json: npm run docs
import { readFileSync, writeFileSync } from 'node:fs'
const s = JSON.parse(readFileSync(new URL('../src/data/sources.json', import.meta.url), 'utf8'))
const row = (x) => `| ${x.org} | [${x.title}](${x.url}) | ${x.status === 'read' ? 'قُرئ المحتوى' : '**رابط لم يُقرأ محتواه**'} | ${x.verified} |`
writeFileSync(new URL('../DATA_SOURCES.md', import.meta.url), `# مصادر البيانات

يُولَّد هذا الملف من \`src/data/sources.json\`. لا تعدّله يدويًا.

- **قُرئ المحتوى**: قُرئت الصفحة أو مقتطفها الرسمي في التاريخ المذكور، وبعضها من نسخة محفوظة لدى أداة القراءة.
- **رابط لم يُقرأ محتواه**: صفحة رسمية تحتاج إلى مراجعة بشرية قبل الاعتماد عليها.
- مدن المؤسسات ومجالاتها في \`universities.json\` تصنيف تحريري تقريبي، لا بيانات منقولة عن المصدر.

| الجهة | الصفحة | الحالة | تاريخ التحقق |
|---|---|---|---|
${s.map(row).join('\n')}
`)
