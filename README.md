# دليل الدراسة في السويد | Studera i Sverige

موقع عربي مستقل من مبادرات عرب السويد، RAED SHIHAB. ليس جهة حكومية.

React + TypeScript + Vite، واتجاه RTL، دون خادم أو تسجيل دخول أو API مدفوع.

## التشغيل

```bash
npm install
npm run dev      # تطوير
npm test         # فحص البيانات والمصادر والمساعد والبحث
npm run build    # النسخة النهائية في dist
npm run docs     # تحديث DATA_SOURCES.md
```

## تحديث المعلومات

كل المحتوى في `src/data`:

| الملف | المحتوى |
|---|---|
| `sources.json` | الروابط الرسمية وحالة قراءتها وتاريخها |
| `paths.json` | المسارات والخطوات |
| `dates.json` | مواعيد التقديم |
| `facts.json`، `scholarships.json` | المبالغ والمنح |
| `universities.json`، `occupations.json` | المؤسسات والمهن |
| `faq.json`، `glossary.json`، `documents.json` | الأسئلة والقاموس والوثائق |

بعد أي تعديل: غيّر `verified`، ثم شغّل `npm test` و`npm run docs`، وأضف سطرًا في `CHANGELOG.md`.

## خطة المراجعة

- يناير: مبلغ الإعالة الجديد لدى Migrationsverket ومبالغ CSN.
- مارس وأكتوبر: مواعيد القبول الجامعي ومنح SI.
- كل ثلاثة أشهر: صفحات YH وNY وKomvux والمهن.

## النشر

- **GitHub Pages**: ملف `.github/workflows/pages.yml` جاهز. اختر GitHub Actions من Settings ثم Pages.
- **Vercel**: يتعرف على Vite تلقائيًا، ومجلد الناتج `dist`.

المسارات نسبية والتنقل عبر `#`، فلا حاجة إلى إعادة توجيه.
