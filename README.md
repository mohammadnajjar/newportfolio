<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banners/hero-dark.webp">
    <img src="docs/assets/banners/hero-light.webp" width="100%" alt="mohammadnajjar.com: the home page on a desktop and on a phone.">
  </picture>
</p>

<p align="center">
  <b>English</b> · <a href="README.ar.md">العربية</a>
</p>

<p align="center">
  <b><a href="https://mohammadnajjar.com">mohammadnajjar.com</a></b>
</p>

The personal site of Mohammad Najjar, a solution architect in Dubai. A client or an employer can read what he offers,
look at the work, read his articles and book a call. The same pages exist in English and in Arabic (right to left).

It also has three free tools for people who work on e-invoicing and integration. They run in the visitor's browser.

## Free tools

<p align="center">
  <img src="docs/assets/screenshots/zatca-tool.webp" width="100%" alt="ZATCA QR tool with a sample invoice filled in, the QR code and the Base64 payload">
</p>

| Tool | What it does |
|---|---|
| [ZATCA QR code](https://mohammadnajjar.com/tools/zatca-qr/) | Builds the Phase 1 TLV QR for a Saudi e-invoice, or decodes a QR string and checks every tag |
| [E-invoicing readiness](https://mohammadnajjar.com/tools/e-invoicing-readiness-check/) | Twelve yes or no questions per country (Saudi Arabia, UAE), a readiness level and next steps |
| [Arabic mixed-text fixer](https://mohammadnajjar.com/tools/arabic-rtl-text-fixer/) | Puts Arabic text with English words, numbers or code back in reading order, as Unicode isolates or HTML `bdi` |

<p align="center">
  <img src="docs/assets/screenshots/rtl-tool.webp" width="100%" alt="Arabic text before and after the mixed-text fixer">
</p>

## Around the site

<table>
  <tr>
    <td width="50%"><img src="docs/assets/screenshots/services.webp" alt="Services page"><br><b><a href="https://mohammadnajjar.com/services/">Services</a></b></td>
    <td width="50%"><img src="docs/assets/screenshots/blog-list.webp" alt="List of the latest articles"><br><b><a href="https://mohammadnajjar.com/blog/">Blog</a></b></td>
  </tr>
  <tr>
    <td><img src="docs/assets/screenshots/dt.webp" alt="Page about digital transformation in the UAE and Saudi Arabia"><br><b><a href="https://mohammadnajjar.com/digital-transformation/">Digital transformation</a></b></td>
    <td><img src="docs/assets/screenshots/glossary-list.webp" alt="Glossary of technical terms"><br><b><a href="https://mohammadnajjar.com/glossary/">Glossary</a></b></td>
  </tr>
</table>

Also: [About](https://mohammadnajjar.com/about/), [Work](https://mohammadnajjar.com/work/) with case studies,
[Process](https://mohammadnajjar.com/process/), [Experience](https://mohammadnajjar.com/experience/),
[FAQ](https://mohammadnajjar.com/faq/) and [Contact](https://mohammadnajjar.com/contact/).

<sub>Pictures of the live public pages, taken on 31 December 2026. Text on the site changes often.</sub>

## How it is built

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Languages | next-intl: English at `/`, Arabic at `/ar/` |
| Content | Articles and glossary as JSON files, one per entry; only articles marked `published` appear |
| Search and assistants | Sitemap, structured data, Atom feed, [`llms.txt`](https://mohammadnajjar.com/llms.txt), [`projects.json`](https://mohammadnajjar.com/data/projects.json) |
| Contact | Form sends to a lead service and falls back to the visitor's mail app; booking through Cal.com |
| Measurement | Google Tag Manager, Google Analytics 4 and Microsoft Clarity |

## Run it

You need Node.js and npm.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

Two small checks cover the tools. Both passed on 31 December 2026 (10 and 18 checks).

```bash
npm run test:zatca
npm run test:bidi
```

To change texts, articles, projects or contact details, see [Editing content](docs/CONTENT.md).

## Licence and author

No licence has been granted. All rights reserved. Photographs keep their own licences, listed in
[photo credits](public/images/site/CREDITS.md).

**Mohammad Najjar**, Software Architect & Full-Stack Engineer · [github.com/mohammadnajjar](https://github.com/mohammadnajjar)
