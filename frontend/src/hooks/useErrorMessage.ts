import { ApiError } from '../services/http'

/** Texto amigável para qualquer erro lançado por uma requisição. */
export function errorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message
  if (error instanceof Error) return error.message
  return 'Não foi possível concluir a operação.'
}
