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

Main files:

```text
components/
  Books.js                        Class shelf, filters and book grid
  BookReader.js                   PDF flipbook reader
  BookReader.module.css           Reader styles
  BookReaderControls.module.css   Fullscreen and toolbar styles
data/
  books.js                        Book list and ethnic-group names
  site.js                         Class buttons and site data
```

## Adding a book

Add an object to the `books` array in `data/books.js`:

```js
{
  "list": "seven",            // group used by class book lists
  "cls": 7,                   // 0 = pre-primary, 9 = classes 9–10, 11 = classes 11–12
  "name": "গণিত",
  "id": "GOOGLE_DRIVE_FILE_ID",
  "versions": ["bn"],         // "bn", "en" or both
  "tribe": ""                 // ethnic group name, if any
}
```

Optional fields:

| Field | Values | Default |
|---|---|---|
| `level` | `"ebtedayi"`, `"dakhil"`, `"vocational"` | General (সাধারণ) |
| `year` | For example `2025` | 2026 |

The Drive file must be viewable by anyone with the link.

## Content status

- Textbooks listed are mainly for the 2026 academic year, with HSC 2026–27 titles included.
- Books for 2021–2025 are not yet added. Selecting those years shows a link to the NCTB website.

## Source and ownership

Textbook links are taken from the [NCTB website](https://nctb.gov.bd/). The textbooks and their content belong to the National Curriculum and Textbook Board, Bangladesh.