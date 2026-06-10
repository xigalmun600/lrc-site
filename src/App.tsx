import { useEffect, useState } from 'react'
import type { LrcEntry, LrcInput } from './types'
import { fetchEntries, createEntry, updateEntry, deleteEntry } from './api'
import { downloadLrc } from './lrc'
import Navbar from './components/Navbar'
import EntryForm from './components/EntryForm'
import EntryList from './components/EntryList'
import Spinner from './components/Spinner'
import Toast, { type ToastData } from './components/Toast'

function App() {
  const [entries, setEntries] = useState<LrcEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<LrcEntry | null>(null)
  const [toast, setToast] = useState<ToastData | null>(null)
  const [query, setQuery] = useState('')

  // Carga inicial desde Firestore.
  useEffect(() => {
    fetchEntries()
      .then(setEntries)
      .catch(() => showToast({ kind: 'error', message: 'Error al cargar' }))
      .finally(() => setLoading(false))
  }, [])

  // Muestra un mensaje de feedback unos segundos.
  function showToast(data: ToastData) {
    setToast(data)
    setTimeout(() => setToast(null), 3000)
  }

  async function handleSubmit(data: LrcInput) {
    try {
      if (editing) {
        await updateEntry(editing.id, data)
        setEntries((prev) =>
          prev.map((e) => (e.id === editing.id ? { ...editing, ...data } : e)),
        )
        setEditing(null)
        showToast({ kind: 'success', message: 'Letra actualizada' })
      } else {
        const created = await createEntry(data)
        setEntries((prev) => [created, ...prev])
        showToast({ kind: 'success', message: 'Letra añadida' })
      }
    } catch {
      showToast({ kind: 'error', message: 'Error al guardar' })
    }
  }

  async function handleDelete(entry: LrcEntry) {
    if (!confirm(`¿Borrar "${entry.title}"?`)) return
    try {
      await deleteEntry(entry.id)
      setEntries((prev) => prev.filter((e) => e.id !== entry.id))
      if (editing?.id === entry.id) setEditing(null)
      showToast({ kind: 'success', message: 'Letra borrada' })
    } catch {
      showToast({ kind: 'error', message: 'Error al borrar' })
    }
  }

  // Filtra por título (búsqueda en vivo, sin distinguir mayúsculas).
  const visible = entries.filter((e) =>
    e.title.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="app">
      <Navbar />
      <main>
        <EntryForm
          editing={editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
        <input
          className="search"
          type="search"
          placeholder="Buscar por título..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {loading ? (
          <Spinner />
        ) : (
          <EntryList
            entries={visible}
            emptyMessage={
              query
                ? 'No hay resultados para tu búsqueda.'
                : 'No hay letras todavía. Añade la primera.'
            }
            onDownload={downloadLrc}
            onEdit={setEditing}
            onDelete={handleDelete}
          />
        )}
      </main>
      {toast && <Toast kind={toast.kind} message={toast.message} />}
    </div>
  )
}

export default App
