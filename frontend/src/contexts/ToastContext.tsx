import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  type ReactNode,
} from 'react'
import { Toast } from 'primereact/toast'

interface ToastApi {
  success: (message: string) => void
  error: (message: string) => void
  info: (message: string) => void
}

const ToastContext = createContext<ToastApi | null>(null)

/** Feedback não bloqueante; substitui o antigo parâmetro `?success=` da URL. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const ref = useRef<Toast>(null)

  const show = useCallback(
    (severity: 'success' | 'error' | 'info', detail: string) => {
      // Um aviso por vez: o novo substitui o anterior (evita pilha de toasts).
      ref.current?.clear()
      ref.current?.show({
        severity,
        detail,
        life: severity === 'error' ? 7000 : 4000,
      })
    },
    [],
  )

  const api = useMemo<ToastApi>(
    () => ({
      success: (m) => show('success', m),
      error: (m) => show('error', m),
      info: (m) => show('info', m),
    }),
    [show],
  )

  return (
    <ToastContext.Provider value={api}>
      {children}
      <Toast ref={ref} position="bottom-right" />
    </ToastContext.Provider>
  )
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast precisa estar dentro de ToastProvider')
  return ctx
}
