# Portal Educativo Docentes

## Current State
The app has a single-page educational portal with 6 articles (short excerpts), 4 pedagogical strategies, 6 downloadable resources, 6 digital tools, and a newsletter form. Articles are shown as cards with brief excerpts but no full article view.

## Requested Changes (Diff)

### Add
- 6 additional articles (total 12) covering: inclusion, reading comprehension, STEM, SEL, professional development, digital citizenship
- Full article body content (800-1200 words) for each of the 12 articles stored in content.ts
- Individual article view/page: clicking "Leer más" opens a full-article modal or expanded view with the complete text, author bio, and related tags
- Article reading time and word count shown in full view
- A dedicated "Todos los artículos" section listing all 12 articles

### Modify
- `articulos` array in content.ts: add `contenido` field (full HTML-like paragraphs as string array) for each article
- ArticulosSection: clicking "Leer más" button opens full article modal
- BlogDestacadoSection: same click behavior
- Hero stats: update article count to "+120" to reflect expanded library

### Remove
- Nothing removed

## Implementation Plan
1. Expand content.ts: add 6 new articles, add `contenido` (array of paragraph strings) to all 12
2. Create ArticleModal component in App.tsx that shows full article with title, author, date, tags, and all paragraphs
3. Wire "Leer más" and "Leer artículo" buttons to open the modal with the selected article
4. Update hero stat for articles
