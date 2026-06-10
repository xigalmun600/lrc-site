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
  const [tab, setTab] = useState<'canciones' | 'añadir'>('canciones')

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
      setTab('canciones') // tras guardar, volver al listado
    } catch {
      showToast({ kind: 'error', message: 'Error al guardar' })
    }
  }

  // Editar una canción: cargarla en el formulario y cambiar de pestaña.
  function startEdit(entry: LrcEntry) {
    setEditing(entry)
    setTab('añadir')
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

  // Filtra por título (búsqueda en vivo, sin distinguir mayúsculas)
  // y limita a 60 resultados para no renderizar cientos de tarjetas.
  const matches = entries.filter((e) =>
    e.title.toLowerCase().includes(query.toLowerCase()),
  )
  const visible = matches.slice(0, 60)

  return (
    <div className="app">
      <Navbar />

      <nav className="tabs">
        <button
          className={tab === 'canciones' ? 'tab active' : 'tab'}
          onClick={() => setTab('canciones')}
        >
          Canciones
        </button>
        <button
          className={tab === 'añadir' ? 'tab active' : 'tab'}
          onClick={() => {
            setEditing(null)
            setTab('añadir')
          }}
        >
          Añadir
        </button>
      </nav>

      <main>
        {tab === 'añadir' ? (
          <EntryForm
            editing={editing}
            onSubmit={handleSubmit}
            onCancel={() => {
              setEditing(null)
              setTab('canciones')
            }}
          />
        ) : (
          <>
            <input
              className="search"
              type="search"
              placeholder="Buscar por título..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {!loading && matches.length > visible.length && (
              <p className="count">
                Mostrando {visible.length} de {matches.length}. Afina la búsqueda.
              </p>
            )}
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
                onEdit={startEdit}
                onDelete={handleDelete}
              />
            )}
          </>
        )}
      </main>
      {toast && <Toast kind={toast.kind} message={toast.message} />}
    </div>
  )
}

export default App
