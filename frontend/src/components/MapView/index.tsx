import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { Frame } from './styles'
import type { LatLng, MapViewProps } from './types'

// O empacotador renomeia os arquivos; o Leaflet precisa saber os novos caminhos.
const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

const ROUTE_COLOR = '#14b887'
const USER_COLOR = '#1464d6'

/** Texto puro no popup: nomes vêm do banco e nunca são tratados como HTML. */
function popup(text: string): HTMLElement {
  const el = document.createElement('span')
  el.textContent = text
  return el
}

/**
 * Mapa Leaflet com destino, portaria, percurso verificado e posição do GPS.
 * Os tiles vêm do OpenStreetMap, como na versão anterior.
 */
export function MapView({ target, targetLabel, gate, route, userPoint, recenterKey }: MapViewProps) {
  const container = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const user = useRef<L.CircleMarker | null>(null)

  useEffect(() => {
    const el = container.current
    if (!el) return
    const instance = L.map(el, { zoomControl: true, preferCanvas: true }).setView(target, 17)
    map.current = instance
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(instance)
    L.marker(target, { icon: defaultIcon }).addTo(instance).bindPopup(popup(targetLabel))
    if (gate) {
      L.marker(gate.point, { icon: defaultIcon })
        .addTo(instance)
        .bindPopup(popup(`Portaria: ${gate.name}`))
    }
    if (route && route.length >= 2) {
      const line = L.polyline(route, { color: ROUTE_COLOR, weight: 6 }).addTo(instance)
      instance.fitBounds(line.getBounds(), { padding: [25, 25] })
    }

    // O contêiner pode mudar de tamanho depois da montagem (fontes, rotação).
    const observer =
      'ResizeObserver' in window
        ? new ResizeObserver(() => instance.invalidateSize({ pan: false }))
        : null
    observer?.observe(el)
    const timer = window.setTimeout(() => instance.invalidateSize({ pan: false }), 250)

    return () => {
      window.clearTimeout(timer)
      observer?.disconnect()
      instance.remove()
      map.current = null
      user.current = null
    }
    // O mapa é criado uma vez por destino; as demais props têm efeitos próprios.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target[0], target[1]])

  useEffect(() => {
    const instance = map.current
    if (!instance || !userPoint) return
    if (user.current) user.current.setLatLng(userPoint)
    else {
      user.current = L.circleMarker(userPoint as LatLng, {
        radius: 9,
        color: USER_COLOR,
        fillOpacity: 0.8,
      }).addTo(instance)
    }
    instance.setView(userPoint, 17)
  }, [userPoint])

  useEffect(() => {
    if (recenterKey === 0) return
    const instance = map.current
    if (!instance) return
    instance.setView(target, 17)
    const timer = window.setTimeout(() => instance.invalidateSize(), 200)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recenterKey])

  return (
    <Frame>
      <div ref={container} className="map" role="application" aria-label="Mapa da residência" />
    </Frame>
  )
}

export type { MapViewProps }
