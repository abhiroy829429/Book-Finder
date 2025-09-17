import { coverUrl } from '../utils/cover'

export default function BookModal({ selected, onClose }) {
  if (!selected) return null
  return (
    <div className="modalBackdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modalHeader">
          <h2>{selected.title}</h2>
          <button onClick={onClose}>Close</button>
        </div>
        <div className="modalContent">
          <img src={coverUrl(selected.cover_i, 'L')} alt={selected.title} />
          <div className="details">
            <p><strong>Authors:</strong> {(selected.author_name || []).join(', ') || 'Unknown'}</p>
            <p><strong>First published:</strong> {selected.first_publish_year || '—'}</p>
            {!!selected.language?.length && (
              <p><strong>Languages:</strong> {selected.language.join(', ')}</p>
            )}
            {!!selected.subject?.length && (
              <p><strong>Subjects:</strong> {selected.subject.slice(0, 10).join(', ')}{selected.subject.length > 10 ? '…' : ''}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

