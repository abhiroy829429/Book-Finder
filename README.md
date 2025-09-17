# Book Finder (React + Vite)

Book Finder is a React app that lets you search books from Open Library, browse results with covers/authors/years, filter/sort, paginate, view details in a modal, and manage recent searches.

## Demo

-  `https://book-finder-kappa-ten.vercel.app/`

## Features

- Search by title (Open Library Search API)
- Filters: author, year range
- Sorting: relevance, year (desc), title (A→Z)
- Pagination with page-size control
- Results grid with book covers, authors, first publish year
- Book details modal (cover, authors, languages, subjects)
- Recent searches (persisted in localStorage) with removable chips
- Clear empty state when no results are found
- Keyboard: press Enter to search

## Tech Stack

- React 19 + Vite 7
- JavaScript (no TypeScript)
- CSS (global `App.css`)

## Getting Started

1. Install dependencies:
   - `npm install`
2. Start dev server:
   - `npm run dev`
3. Build for production:
   - `npm run build`
4. Preview production build:
   - `npm run preview`

## Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Build static production files to `dist/`
- `npm run preview` — Serve the production build locally

## API

- Endpoint: `https://openlibrary.org/search.json`
- Params used:
  - `title`: query string
  - `author`: optional author filter
  - `from` and `to`: optional year range
  - `limit`: page size (10/20/40)
  - `offset`: `(page - 1) * pageSize`
- Covers: `https://covers.openlibrary.org/b/id/{cover_i}-{S|M|L}.jpg`

## Project Structure

```
src/
  components/
    BookModal.jsx
    Filters.jsx
    NoResults.jsx
    Pagination.jsx
    RecentChips.jsx
    ResultsGrid.jsx
    SearchBar.jsx
  utils/
    cover.js
  App.css
  App.jsx
  index.css
  main.jsx
```

## Components

- SearchBar: input + submit; handles Enter to search
- Filters: author, years, sort, page size
- RecentChips: recent terms with removable X buttons
- Pagination: prev/next and page display
- ResultsGrid: responsive cards with cover/title/author/year
- BookModal: enlarged cover and metadata
- NoResults: empty state message

## State & Behavior

- `App.jsx` maintains state for query, results, loading, error, page, pageSize, filters, sorting, selected book, and recent terms.
- Recent terms are saved to `localStorage` under `recentSearches` (latest 10, unique).
- Pressing Enter in the search bar or clicking Search triggers the request.
- Changing page or page size re-queries with the same search.

## Styling

- All styles live in `src/App.css`. Classes are applied in components. Customize colors, spacing, and layout there.

## Troubleshooting

- Dev server not reachable: ensure no other process uses port 5173; restart with `npm run dev`.
- CORS/network errors: retry; the Open Library API is public and rate-limited.
- No covers show: some books lack `cover_i`; a placeholder is displayed.

## License

MIT
