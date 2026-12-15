export type Role = 'superadmin' | 'admin' | 'porter'

export interface SessionUser {
  id: number
  name: string
  email: string
  role: Role
  condo_id: number | null
}

export interface SessionInfo {
  user: SessionUser | null
  csrf: string
}

export interface LoginResult {
  user: SessionUser
  csrf: string
}

export interface CondoRow {
  id: number
  name: string
  houses: number
  gates: number
}

export interface DashboardData {
  condos: CondoRow[]
  totals: { condos: number; houses: number; gates: number; recent_links: number }
}

export interface House {
  id: number
  condo_id: number
  block: string
  number: string
  lat: number
  lng: number
  reference: string
  route_verified: boolean
}

export interface Gate {
  id: number
  condo_id: number
  name: string
  lat: number | null
  lng: number | null
}

export interface CondoDetail {
  condo: { id: number; name: string }
  houses: House[]
  gates: Gate[]
}

export interface HousePayload {
  block: string
  number: string
  lat: string
  lng: string
  reference: string
}

export interface GatePayload {
  name: string
  lat: string
  lng: string
}

export interface ManagedUser extends SessionUser {
  condo_name: string | null
  is_self: boolean
  can_edit: boolean
  can_delete: boolean
}

export interface UsersData {
  condos: { id: number; name: string }[]
  users: ManagedUser[]
}

export interface NewUserPayload {
  condo_id: number
  name: string
  email: string
  password: string
  role: 'admin' | 'porter'
}

export interface UserDetail extends SessionUser {
  condo_name: string | null
}

export interface PortariaLink {
  id: number
  house_id: number
  house_label: string
  created_at: string | null
  active: boolean
}

export interface PortariaData {
  condos: { id: number; name: string }[]
  houses: { id: number; condo_id: number; block: string; number: string }[]
  gates: { id: number; condo_id: number; name: string }[]
  links: PortariaLink[]
  page: number
  pages: number
  total: number
  public_url: string
}

export interface CreatedLink {
  id: number
  token: string
  qr_url: string
  public_url: string
}

export interface PublicRoute {
  condo: { name: string }
  house: {
    block: string
    number: string
    lat: number
    lng: number
    reference: string
  }
  gate: { name: string; lat: number | null; lng: number | null } | null
  urls: { google: string; waze: string; apple: string }
  geometry: [number, number][] | null
}
