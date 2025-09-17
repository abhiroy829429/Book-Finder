export default function Filters({
  authorFilter,
  setAuthorFilter,
  yearStart,
  setYearStart,
  yearEnd,
  setYearEnd,
  sortBy,
  setSortBy,
  pageSize,
  setPageSize,
  resetPage,
}) {
  return (
    <div className="filters">
      <input
        value={authorFilter}
        onChange={(e) => setAuthorFilter(e.target.value)}
        placeholder="Filter by author"
      />
      <input
        value={yearStart}
        onChange={(e) => setYearStart(e.target.value)}
        placeholder="Year from"
        type="number"
      />
      <input
        value={yearEnd}
        onChange={(e) => setYearEnd(e.target.value)}
        placeholder="Year to"
        type="number"
      />
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="relevance">Sort: Relevance</option>
        <option value="year">Sort: Year (desc)</option>
        <option value="title">Sort: Title (A→Z)</option>
      </select>
      <select
        value={pageSize}
        onChange={(e) => {
          setPageSize(parseInt(e.target.value, 10))
          resetPage()
        }}
      >
        <option value={10}>10 / page</option>
        <option value={20}>20 / page</option>
        <option value={40}>40 / page</option>
      </select>
    </div>
  )
}

