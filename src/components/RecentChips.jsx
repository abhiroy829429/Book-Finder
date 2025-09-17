export default function RecentChips({ recent, onSearch, onRemove }) {
  if (!recent?.length) return null
  return (
    <div className="recent">
      <span>Recent:</span>
      {recent.map((r) => (
        <div key={r} className="chip">
          <button className="chipText" onClick={() => onSearch(r)}>
            {r}
          </button>
          <button className="chipClose" aria-label={`Remove ${r}`} onClick={() => onRemove(r)}>
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

