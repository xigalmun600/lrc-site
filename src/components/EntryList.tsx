import type { LrcEntry } from '../types'
import EntryCard from './EntryCard'

interface Props {
  entries: LrcEntry[]
  emptyMessage: string
  onDownload: (entry: LrcEntry) => void
  onEdit: (entry: LrcEntry) => void
  onDelete: (entry: LrcEntry) => void
}

export default function EntryList({ entries, emptyMessage, onDownload, onEdit, onDelete }: Props) {
  if (entries.length === 0) {
    return <p className="empty">{emptyMessage}</p>
  }

  return (
    <div className="list">
      {entries.map((entry) => (
        <EntryCard
          key={entry.id}
          entry={entry}
          onDownload={onDownload}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
