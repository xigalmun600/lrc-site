export type ToastKind = 'success' | 'error'

export interface ToastData {
  kind: ToastKind
  message: string
}

export default function Toast({ kind, message }: ToastData) {
  return <div className={`toast toast-${kind}`}>{message}</div>
}
