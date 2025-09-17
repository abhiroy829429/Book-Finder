export default function SearchBar({ query, setQuery, loading, onSearch }) {
  return (
    <form
      className="searchRow"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch()
      }}
    >
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by title (e.g., The Hobbit)"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  )
}

