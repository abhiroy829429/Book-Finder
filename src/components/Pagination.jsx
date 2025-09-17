export default function Pagination({ page, totalPages, onPrev, onNext }) {
  if (totalPages <= 1) return null
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={onPrev}>Prev</button>
      <span>
        Page {page} / {totalPages}
      </span>
      <button disabled={page >= totalPages} onClick={onNext}>Next</button>
    </div>
  )
}

