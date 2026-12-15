import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { api } from '../services/api'
import { UNAUTHORIZED_EVENT } from '../services/http'
import type { SessionUser } from '../types/api'

interface AuthState {
  user: SessionUser | null
  /** `true` até a primeira consulta de sessão terminar. */
  loading: boolean
  login: (email: string, password: string, area: 'admin' | 'porter') => Promise<SessionUser>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [user, setUser] = useState<SessionUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    api
      .session()
      .then((s) => active && setUser(s.user))
      .catch(() => active && setUser(null))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  // Sessão expirada ou conta excluída: qualquer 401 devolve ao login.
  useEffect(() => {
    const onUnauthorized = () => {
      setUser(null)
      queryClient.clear()
      api.session().catch(() => undefined)
    }
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized)
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized)
  }, [queryClient])

  const login = useCallback<AuthState['login']>(
    async (email, password, area) => {
      const result = await api.login(email, password, area)
      queryClient.clear()
      setUser(result.user)
      return result.user
    },
    [queryClient],
  )

  const logout = useCallback(async () => {
    try {
      await api.logout()
    } finally {
      queryClient.clear()
      setUser(null)
    }
  }, [queryClient])

  const value = useMemo(
    () => ({ user, loading, login, logout }),
    [user, loading, login, logout],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth precisa estar dentro de AuthProvider')
  return ctx
}
