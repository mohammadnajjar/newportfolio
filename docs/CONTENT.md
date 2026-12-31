# Editing content

[Back to the overview](../README.md).

| To change | Edit |
|---|---|
| Interface texts, services, FAQ | `data/messages/en.json` and `data/messages/ar.json`, same keys in both |
| Contact details and site name | `config/app.config.ts` |
| Menu | `data/navigation/index.ts` |
| Projects and case studies | `lib/projects.ts` |
| Articles | `content/blog/<slug>.json`, both languages in one file |
| Glossary | `content/glossary/<slug>.json` |
| Tools list | `data/tools/index.ts` |
| Photographs | `data/site-photos.ts`, with source and licence in `public/images/site/CREDITS.md` |

## Articles

One file is one article. It holds `slug`, `status` (`draft` or `published`), dates, tags, sources and the `en` and `ar`
texts with title, lead, table of contents, body and questions. Only `published` files reach the site. No code change is
needed for a new article.

## Pages

Routes are under `app/[locale]/(website)/`. Parts used by one feature are in `modules/<feature>/`. Every address ends
with a slash.
