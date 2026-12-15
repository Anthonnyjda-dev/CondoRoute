import { keepPreviousData, QueryClient, useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import { ApiError } from '../services/http'

/** Chaves de cache; mutações invalidam por prefixo. */
export const keys = {
  dashboard: ['dashboard'] as const,
  condos: ['condos'] as const,
  condo: (id: number) => ['condo', id] as const,
  users: ['users'] as const,
  user: (id: number) => ['user', id] as const,
  portaria: ['portaria'] as const,
  publicRoute: (token: string) => ['public', token] as const,
}

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Erros 4xx são definitivos (permissão, inexistente); não repetir.
        retry: (count, error) =>
          !(error instanceof ApiError && error.status >= 400 && error.status < 500) &&
          count < 2,
        refetchOnWindowFocus: false,
        staleTime: 15_000,
      },
    },
  })
}

export const useDashboard = () =>
  useQuery({ queryKey: keys.dashboard, queryFn: api.dashboard })

export const useCondos = () => useQuery({ queryKey: keys.condos, queryFn: api.condos })

export const useCondoDetail = (id: number) =>
  useQuery({ queryKey: keys.condo(id), queryFn: () => api.condoDetail(id), enabled: id > 0 })

export const useUsers = () => useQuery({ queryKey: keys.users, queryFn: api.users })

export const useUser = (id: number) =>
  useQuery({ queryKey: keys.user(id), queryFn: () => api.user(id), enabled: id > 0 })

export const usePortaria = (page: number) =>
  useQuery({
    queryKey: [...keys.portaria, page],
    queryFn: () => api.portaria(page),
    placeholderData: keepPreviousData,
  })

export const usePublicRoute = (token: string) =>
  useQuery({
    queryKey: keys.publicRoute(token),
    queryFn: () => api.publicRoute(token),
    retry: false,
    staleTime: 0,
  })
