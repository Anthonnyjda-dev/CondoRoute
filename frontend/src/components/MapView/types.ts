export type LatLng = [number, number]

export interface MapViewProps {
  target: LatLng
  targetLabel: string
  gate: { name: string; point: LatLng } | null
  /** Percurso já verificado; sem ele, nenhuma linha é desenhada. */
  route: LatLng[] | null
  /** Posição atual do entregador (GPS), quando ativada. */
  userPoint: LatLng | null
  /** Incrementar para recentrar o mapa no destino. */
  recenterKey: number
}
