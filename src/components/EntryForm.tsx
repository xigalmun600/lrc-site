import { useEffect, useState } from 'react'
import type { LrcEntry, LrcInput } from '../types'
import { LANGUAGES } from '../types'

interface Props {
  // Si se pasa, el formulario está en modo edición.
  editing: LrcEntry | null
  onSubmit: (data: LrcInput) => void
  onCancel: () => void
}

const empty: LrcInput = {
  title: '',
  artist: '',
  durationSec: 0,
  language: 'Español',
  lrc: '',
}

export default function EntryForm({ editing, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<LrcInput>(empty)

  // Al pasar a modo edición, precargar los datos de la entrada.
  useEffect(() => {
    if (editing) {
      const { title, artist, durationSec, language, lrc } = editing
      setForm({ title, artist, durationSec, language, lrc })
    } else {
      setForm(empty)
    }
  }, [editing])

  function handleSubmit() {
    onSubmit(form)
    if (!editing) setForm(empty)
  }

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit()
      }}
    >
      <h2>{editing ? 'Editar letra' : 'Añadir letra'}</h2>

      <label>
        Título
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
      </label>

      <label>
        Artista
        <input
          value={form.artist}
          onChange={(e) => setForm({ ...form, artist: e.target.value })}
          required
        />
      </label>

      <label>
        Duración (segundos)
        <input
          type="number"
          min="0"
          value={form.durationSec}
          onChange={(e) =>
            setForm({ ...form, durationSec: Number(e.target.value) })
          }
          required
        />
      </label>

      <label>
        Idioma
        <select
          value={form.language}
          onChange={(e) =>
            setForm({ ...form, language: e.target.value as LrcInput['language'] })
          }
        >
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </label>

      <label>
        Letra (.lrc)
        <textarea
          value={form.lrc}
          onChange={(e) => setForm({ ...form, lrc: e.target.value })}
          placeholder="[00:00.00]Primera línea"
          required
        />
      </label>

      <div className="form-actions">
        <button type="submit">{editing ? 'Guardar' : 'Añadir'}</button>
        {editing && (
          <button type="button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
