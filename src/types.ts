// Idioma de la letra: campo de selección cerrada (union type).
export type Language = 'Español' | 'Inglés' | 'Japonés' | 'Otro'

export const LANGUAGES: Language[] = ['Español', 'Inglés', 'Japonés', 'Otro']

// Entidad principal: una entrada de letra sincronizada (.lrc).
export interface LrcEntry {
  id: string // id del documento de Firestore (autogenerado)
  title: string // título de la canción
  artist: string // intérprete
  durationSec: number // duración en segundos
  language: Language // idioma (selección cerrada)
  lrc: string // texto de la letra sincronizada: líneas [mm:ss.xx]
}

// Datos del formulario: la entrada sin su id.
export type LrcInput = Omit<LrcEntry, 'id'>
