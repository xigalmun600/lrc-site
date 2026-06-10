import type { LrcEntry } from './types'

// Genera un archivo .lrc a partir del texto guardado y lo descarga.
export function downloadLrc(entry: LrcEntry) {
  const blob = new Blob([entry.lrc], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${entry.title || 'letra'}.lrc`
  a.click()
  URL.revokeObjectURL(url)
}
