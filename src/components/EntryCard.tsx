import type { LrcEntry } from '../types'

interface Props {
  entry: LrcEntry
  onDownload: (entry: LrcEntry) => void
  onEdit: (entry: LrcEntry) => void
  onDelete: (entry: LrcEntry) => void
}

// Convierte segundos a mm:ss.
function formatDuration(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function EntryCard({ entry, onDownload, onEdit, onDelete }: Props) {
  return (
    <article className="card">
      <h2>{entry.title}</h2>
      <p className="artist">{entry.artist}</p>
      <p className="meta">
        <span>{formatDuration(entry.durationSec)}</span>
        <span className="badge">{entry.language}</span>
      </p>
      <pre className="lrc-preview">{entry.lrc}</pre>
      <div className="card-actions">
        <button onClick={() => onDownload(entry)}>Descargar .lrc</button>
        <button onClick={() => onEdit(entry)}>Editar</button>
        <button className="danger" onClick={() => onDelete(entry)}>
          Borrar
        </button>
      </div>
    </article>
  )
}
