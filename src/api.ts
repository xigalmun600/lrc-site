import type { LrcEntry, LrcInput, Language } from './types'

// Config de Firestore (API REST, sin SDK).
const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY
const PROJECT_ID = import.meta.env.VITE_FIREBASE_PROJECT_ID
const BASE_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/lrc-entries`

// --- Conversión al formato de la API REST de Firestore ---
// Firestore guarda cada campo envuelto en su tipo: { stringValue }, { integerValue }...

interface FsDoc {
  name: string // ".../documents/lrc-entries/{id}"
  fields: Record<string, { stringValue?: string; integerValue?: string }>
}

// Objeto plano -> campos de Firestore.
function toFields(data: LrcInput) {
  return {
    fields: {
      title: { stringValue: data.title },
      artist: { stringValue: data.artist },
      durationSec: { integerValue: String(data.durationSec) },
      language: { stringValue: data.language },
      lrc: { stringValue: data.lrc },
    },
  }
}

// Documento de Firestore -> objeto LrcEntry.
function fromDoc(doc: FsDoc): LrcEntry {
  const f = doc.fields
  return {
    id: doc.name.split('/').pop() ?? '',
    title: f.title?.stringValue ?? '',
    artist: f.artist?.stringValue ?? '',
    durationSec: Number(f.durationSec?.integerValue ?? 0),
    language: (f.language?.stringValue ?? 'Otro') as Language,
    lrc: f.lrc?.stringValue ?? '',
  }
}

// Lee todas las entradas. La API devuelve los documentos por páginas
// (300 como máximo), así que se siguen los nextPageToken hasta el final.
export async function fetchEntries(): Promise<LrcEntry[]> {
  const docs: FsDoc[] = []
  let pageToken = ''
  do {
    const res = await fetch(
      `${BASE_URL}?key=${API_KEY}&pageSize=300&pageToken=${pageToken}`,
    )
    if (!res.ok) throw new Error('Error al cargar')
    const data = await res.json()
    // Si la página está vacía, Firestore no devuelve "documents".
    docs.push(...(data.documents ?? []))
    pageToken = data.nextPageToken ?? ''
  } while (pageToken)
  return docs.map(fromDoc)
}

// Crea una entrada y devuelve la versión con id.
export async function createEntry(data: LrcInput): Promise<LrcEntry> {
  const res = await fetch(`${BASE_URL}?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(toFields(data)),
  })
  if (!res.ok) throw new Error('Error al crear')
  return fromDoc(await res.json())
}

// Actualiza una entrada existente.
export async function updateEntry(id: string, data: LrcInput): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}?key=${API_KEY}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(toFields(data)),
  })
  if (!res.ok) throw new Error('Error al actualizar')
}

// Borra una entrada.
export async function deleteEntry(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}?key=${API_KEY}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Error al borrar')
}
