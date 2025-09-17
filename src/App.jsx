import { useEffect, useMemo, useState } from 'react'
import './App.css'
import BookModal from './components/BookModal'
import Filters from './components/Filters'
import NoResults from './components/NoResults'
import Pagination from './components/Pagination'
import RecentChips from './components/RecentChips'
import ResultsGrid from './components/ResultsGrid'
import SearchBar from './components/SearchBar'

function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [total, setTotal] = useState(0)
  const [authorFilter, setAuthorFilter] = useState('')
  const [yearStart, setYearStart] = useState('')
  const [yearEnd, setYearEnd] = useState('')
  const [sortBy, setSortBy] = useState('relevance')
  const [selected, setSelected] = useState(null)
  const [recent, setRecent] = useState(() => {
    try {
      const raw = localStorage.getItem('recentSearches')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const removeRecent = (term) => {
    setRecent((prev) => prev.filter((r) => r !== term))
  }

  useEffect(() => {
    localStorage.setItem('recentSearches', JSON.stringify(recent.slice(0, 10)))
  }, [recent])

  const handleSearch = async (q) => {
    const finalQuery = typeof q === 'string' ? q.trim() : query.trim()
    if (!finalQuery) return
    setLoading(true)
    setError(null)
    try {
      const offset = (page - 1) * pageSize
      const url = new URL('https://openlibrary.org/search.json')
      url.searchParams.set('title', finalQuery)
      if (authorFilter) url.searchParams.set('author', authorFilter)
      if (yearStart) url.searchParams.set('from', yearStart)
      if (yearEnd) url.searchParams.set('to', yearEnd)
      url.searchParams.set('limit', String(pageSize))
      url.searchParams.set('offset', String(offset))
      const res = await fetch(url.toString())
      if (!res.ok) throw new Error('Network error')
      const data = await res.json()
      setResults(data.docs)
      setTotal(data.numFound)
      setRecent((prev) => [finalQuery, ...prev.filter((x) => x !== finalQuery)].slice(0, 10))
    } catch (e) {
      setError(e?.message || 'Failed to fetch')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (query) {
      handleSearch()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize])

  const sortedResults = useMemo(() => {
    const copy = [...results]
    if (sortBy === 'year') {
      copy.sort((a, b) => (b.first_publish_year || 0) - (a.first_publish_year || 0))
    } else if (sortBy === 'title') {
      copy.sort((a, b) => a.title.localeCompare(b.title))
    }
    return copy
  }, [results, sortBy])

  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  return (
    <div className="container">
      <header className="header">
        <h1>Book Finder</h1>
        <p>Search Open Library for books by title and explore details.</p>
      </header>

      <section className="controls">
        <SearchBar
          query={query}
          setQuery={setQuery}
          loading={loading}
          onSearch={() => { setPage(1); handleSearch() }}
        />
        <Filters
          authorFilter={authorFilter}
          setAuthorFilter={setAuthorFilter}
          yearStart={yearStart}
          setYearStart={setYearStart}
          yearEnd={yearEnd}
          setYearEnd={setYearEnd}
          sortBy={sortBy}
          setSortBy={setSortBy}
          pageSize={pageSize}
          setPageSize={setPageSize}
          resetPage={() => setPage(1)}
        />
        <RecentChips
          recent={recent}
          onSearch={(r) => { setQuery(r); setPage(1); handleSearch(r) }}
          onRemove={removeRecent}
        />
      </section>

      {error && <div className="error">{error}</div>}

      {!loading && query && total === 0 && <NoResults />}

      <section className="metaRow">
        <span>{total ? `Found ${total.toLocaleString()} results` : 'Enter a title to search'}</span>
        {total > 0 && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onPrev={() => setPage((p) => p - 1)}
            onNext={() => setPage((p) => p + 1)}
          />
        )}
      </section>

      <ResultsGrid results={sortedResults} onSelect={setSelected} />

      <BookModal selected={selected} onClose={() => setSelected(null)} />
    </div>
  )
}

export default App
