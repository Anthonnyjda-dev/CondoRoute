import type {
  CondoDetail,
  CondoRow,
  CreatedLink,
  DashboardData,
  GatePayload,
  House,
  HousePayload,
  LoginResult,
  NewUserPayload,
  PortariaData,
  PublicRoute,
  SessionInfo,
  SessionUser,
  UserDetail,
  UsersData,
  Gate,
} from '../types/api'
import { http, setCsrfToken } from './http'

/** Funções finas sobre os endpoints `/api`; uma por operação do backend. */
export const api = {
  async session(): Promise<SessionInfo> {
    const data = await http.get<SessionInfo>('/api/session')
    setCsrfToken(data.csrf)
    return data
  },
  async login(email: string, password: string, area: 'admin' | 'porter') {
    const data = await http.post<LoginResult>('/api/login', { email, password, area })
    setCsrfToken(data.csrf)
    return data
  },
  async logout() {
    const data = await http.post<{ ok: boolean; csrf: string }>('/api/logout')
    setCsrfToken(data.csrf)
  },

  dashboard: () => http.get<DashboardData>('/api/dashboard'),

  condos: () => http.get<{ condos: CondoRow[] }>('/api/condos'),
  createCondo: (name: string) =>
    http.post<{ id: number; name: string }>('/api/condos', { name }),
  condoDetail: (id: number) => http.get<CondoDetail>(`/api/condos/${id}`),
  createGate: (condoId: number, payload: GatePayload) =>
    http.post<Gate>('/api/gates', { condo_id: condoId, ...payload }),
  createHouse: (condoId: number, payload: HousePayload) =>
    http.post<House>('/api/houses', { condo_id: condoId, ...payload }),
  updateHouse: (id: number, payload: HousePayload) =>
    http.put<House>(`/api/houses/${id}`, payload),

  users: () => http.get<UsersData>('/api/users'),
  user: (id: number) => http.get<UserDetail>(`/api/users/${id}`),
  createUser: (payload: NewUserPayload) =>
    http.post<SessionUser>('/api/users', payload),
  updateCredentials: (id: number, email: string, password: string) =>
    http.put<SessionUser>(`/api/users/${id}/credentials`, { email, password }),
  deleteUser: (id: number) =>
    http.post<{ ok: boolean }>(`/api/users/${id}/delete`, { confirm_delete: true }),

  portaria: (page: number) => http.get<PortariaData>(`/api/portaria?page=${page}`),
  createLink: (houseId: number, gateId: number | null) =>
    http.post<CreatedLink>('/api/links', { house_id: houseId, gate_id: gateId }),
  revokeLink: (id: number) => http.post<{ ok: boolean }>(`/api/links/${id}/revoke`),
  reactivateLink: (id: number) =>
    http.post<{ ok: boolean }>(`/api/links/${id}/reactivate`),
  deleteLink: (id: number) => http.post<{ ok: boolean }>(`/api/links/${id}/delete`),

  publicRoute: (token: string) =>
    http.get<PublicRoute>(`/api/public/${encodeURIComponent(token)}`),
}
