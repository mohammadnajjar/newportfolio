<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banners/hero-ar-dark.webp">
    <img src="docs/assets/banners/hero-ar-light.webp" width="100%" alt="mohammadnajjar.com: الصفحة الرئيسية العربية على الحاسوب والهاتف">
  </picture>
</p>

<p align="center">
  <a href="README.md">English</a> · <b>العربية</b>
</p>

<p align="center">
  <b><a href="https://mohammadnajjar.com/ar/">mohammadnajjar.com</a></b>
</p>

<div dir="rtl">

الموقع الشخصي لمحمد نجار، مهندس حلول في دبي. يقرأ فيه العميل أو صاحب العمل ما يقدّمه، ويطّلع على أعماله ومقالاته، ويحجز
مكالمة. الصفحات نفسها متوفرة بالإنجليزية وبالعربية من اليمين إلى اليسار.

وفيه ثلاث أدوات مجانية لمن يعمل على الفوترة الإلكترونية والتكامل بين الأنظمة، تعمل كلها داخل متصفح الزائر.

## الأدوات المجانية

| الأداة | ماذا تفعل |
|---|---|
| [رمز QR لزاتكا](https://mohammadnajjar.com/ar/tools/zatca-qr/) | تنشئ رمز المرحلة الأولى بصيغة TLV للفاتورة السعودية، أو تقرأ نص الرمز وتتحقق من كل حقل |
| [جاهزية الفوترة الإلكترونية](https://mohammadnajjar.com/ar/tools/e-invoicing-readiness-check/) | اثنا عشر سؤالًا لكل دولة (السعودية والإمارات) بنعم أو لا، ثم مستوى الجاهزية والخطوات التالية |
| [مصلح النص المختلط](https://mohammadnajjar.com/ar/tools/arabic-rtl-text-fixer/) | يعيد ترتيب النص العربي الذي فيه كلمات إنجليزية أو أرقام أو كود |

<p align="center">
  <img src="docs/assets/screenshots/rtl-tool.webp" width="100%" alt="نص عربي قبل الإصلاح وبعده">
</p>

## داخل الموقع

<table>
  <tr>
    <td width="33%"><img src="docs/assets/screenshots/phone-home-ar.webp" alt="الصفحة الرئيسية العربية على الهاتف"></td>
    <td width="33%"><img src="docs/assets/screenshots/phone-services.webp" alt="صفحة الخدمات العربية على الهاتف"></td>
    <td width="33%"><img src="docs/assets/screenshots/phone-zatca.webp" alt="أداة رمز QR على الهاتف بفاتورة نموذجية"></td>
  </tr>
  <tr>
    <td align="center">الرئيسية</td>
    <td align="center">الخدمات</td>
    <td align="center">أداة زاتكا</td>
  </tr>
</table>

<sub>صور من الصفحات العامة المنشورة بتاريخ 31 ديسمبر 2026. نصوص الموقع تتغيّر باستمرار.</sub>

## كيف بُني

| الطبقة | التقنية |
|---|---|
| الإطار | Next.js 15 (App Router) وReact 19 وTypeScript |
| اللغتان | next-intl: الإنجليزية على `/` والعربية على `/ar/` |
| المحتوى | المقالات والمصطلحات ملفات JSON، ملف لكل مادة، ولا يظهر من المقالات إلا المنشور |
| لمحركات البحث والمساعدات | خريطة الموقع وبيانات منظمة وخلاصة Atom و`llms.txt` |
| التواصل | نموذج يرسل إلى خدمة استقبال الطلبات، وإن تعذّر يفتح بريد الزائر، مع حجز عبر Cal.com |
| القياس | Google Tag Manager وGoogle Analytics 4 وMicrosoft Clarity |

## التشغيل

</div>

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

<div dir="rtl">

لتعديل النصوص والمقالات والمشاريع راجع [تعديل المحتوى](docs/CONTENT.md) (بالإنجليزية).

## الترخيص والمؤلف

لم يُمنح أي ترخيص، وجميع الحقوق محفوظة. للصور رخصها الخاصة، وهي مذكورة في [قائمة الصور](public/images/site/CREDITS.md).

**محمد نجار** · [github.com/mohammadnajjar](https://github.com/mohammadnajjar)

</div>
