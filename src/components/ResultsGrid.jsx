import { coverUrl } from '../utils/cover'

export default function ResultsGrid({ results, onSelect }) {
  return (
    <section className="grid">
      {results.map((b) => (
        <article key={b.key} className="card" onClick={() => onSelect(b)}>
          <img src={coverUrl(b.cover_i)} alt={b.title} />
          <div className="cardBody">
            <h3>{b.title}</h3>
            <p className="muted">{(b.author_name || []).join(', ') || 'Unknown author'}</p>
            <p className="muted">{b.first_publish_year || '—'}</p>
          </div>
        </article>
      ))}
    </section>
  )
}

