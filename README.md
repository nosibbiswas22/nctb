# NCTB: National Curriculum and Textbook Board

**জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (এনসিটিবি)**

A web application for finding and reading NCTB textbooks online, with a Bangla interface, class-wise browsing and a page-turning PDF reader.

## Features

- **Class shelf** from pre-primary to class 12. The selected class stays until the user changes it (within the same browser tab).
- **Filters** for stream (সাধারণ, ইবতেদায়ি, দাখিল, কারিগরি), academic year (2021–2026), language version (বাংলা, ইংরেজি) and ethnic-group language books.
- **Book reader** with page flipping, swipe and keyboard navigation, page jump, fullscreen and PDF download.
- **Search by book name** on class book lists.

## Tech stack

- [Next.js](https://nextjs.org/) and React
- [PDF.js](https://mozilla.github.io/pdf.js/) (`pdfjs-dist`) for rendering pages
- [StPageFlip](https://github.com/Nodlik/StPageFlip) (`page-flip`) for the flipbook
- [Lucide](https://lucide.dev/) (`lucide-react`) icons
- CSS Modules

## Getting started

You need [Node.js](https://nodejs.org/) (a current LTS release) and npm.

```bash
git clone <repository-url>
cd <project-folder>
npm install
npm run dev
```

Then open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Project structure

```text
messages/            UI text: bn.json, en.json (next-intl)
src/
  app/[locale]/      One folder per page, grouped by section: (books), (curriculum), (notices), (about), (contact)
  app/api/pdf/       PDF proxy for the reader
  components/        books, chat, common, content, home, layout, notices, officers, reader
  config/routes.json Page titles and parents (drives breadcrumbs)
  data/              JSON records and page content
  i18n/              Locale routing and data translations (content-en.json)
  models/            Record definitions
  repositories/      The only code that reads records
  proxy.js           Locale handling
```

## How a request flows

`proxy.js` picks the locale, the page asks a repository for data, the model fills in defaults, and components render it. Bangla URLs have no prefix (`/books`); English uses `/en/books`.

## Common tasks

- **Add a book:** add an object to `src/data/books.json` (fields are listed in `src/models/book.js`). The Drive file must be viewable by anyone with the link.
- **Add a page:** add `src/data/pages/<slug>.json`, copy a `page.js` into `src/app/[locale]/(section)/<slug>/` and change the slug, then add it to `src/config/routes.json`.
- **Add UI text:** add the same key to both files in `messages/`.
- **Translate data:** add the Bangla text and its English to `src/i18n/content-en.json`.
- **Add a menu item:** edit `nav` in `src/components/layout/Layout.js` and the `nav` messages.

## Adding a database later

Replace the bodies of the functions in `src/repositories/` with queries that return the shapes in `src/models/`. Home slides, classes and chat rules are still imported directly from `src/data/`; move them behind a repository if they need to be editable.

## Content status

- Textbooks listed are mainly for the 2026 academic year, with HSC 2026–27 titles included.
- Books for 2021–2025 are not yet added. Selecting those years shows a link to the NCTB website.

## Source and ownership

Textbook links are taken from the [NCTB website](https://nctb.gov.bd/). The textbooks and their content belong to the National Curriculum and Textbook Board, Bangladesh.