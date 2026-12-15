import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ChevronRight, LocateFixed, MapPin, Navigation, Map as MapIcon, Milestone, Navigation2, Square } from 'lucide-react'
import { Brand } from '../../components/Brand'
import { Button } from '../../components/Button'
import { MapView } from '../../components/MapView'
import type { LatLng } from '../../components/MapView/types'
import { Notice } from '../../components/Notice'
import { Spinner } from '../../components/Spinner'
import { usePublicRoute } from '../../hooks/queries'
import { errorMessage } from '../../hooks/useErrorMessage'
import { ApiError } from '../../services/http'
import {
  App,
  Caption,
  Content,
  Destination,
  GpsActions,
  Head,
  NavList,
  Page,
  SectionTitle,
  Unavailable,
} from './styles'

const DEFAULT_CAPTION = 'Mapa de referência. Ative sua localização pelo botão abaixo, se desejar.'

export function PublicRoutePage() {
  const token = useParams().token ?? ''
  const query = usePublicRoute(token)
  const [caption, setCaption] = useState(DEFAULT_CAPTION)
  const [userPoint, setUserPoint] = useState<LatLng | null>(null)
  const [recenterKey, setRecenterKey] = useState(0)
  const watch = useRef<number | null>(null)
  const mapSection = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = 'Entregar · CondoRoute'
    return () => {
      if (watch.current !== null) navigator.geolocation?.clearWatch(watch.current)
    }
  }, [])

  const locate = () => {
    if (!navigator.geolocation) {
      setCaption('Seu navegador não oferece localização.')
      return
    }
    if (!window.isSecureContext) {
      setCaption('Para usar GPS no celular, abra o sistema por HTTPS.')
      return
    }
    if (watch.current !== null) navigator.geolocation.clearWatch(watch.current)
    watch.current = navigator.geolocation.watchPosition(
      (p) => {
        setUserPoint([p.coords.latitude, p.coords.longitude])
        setCaption(
          `Localização recebida · precisão aproximada de ${Math.round(p.coords.accuracy)} m`,
        )
      },
      (e) => setCaption(`Não foi possível obter a localização: ${e.message}`),
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 },
    )
  }

  const stop = () => {
    if (watch.current !== null) navigator.geolocation.clearWatch(watch.current)
    watch.current = null
    setCaption('Acompanhamento de GPS interrompido.')
  }

  const showInternal = () => {
    mapSection.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setRecenterKey((k) => k + 1)
  }

  if (query.isPending) {
    return (
      <Unavailable>
        <div className="loading">
          <Spinner label="Carregando destino" size={28} />
        </div>
      </Unavailable>
    )
  }

  if (query.isError) {
    const gone = query.error instanceof ApiError && query.error.status === 404
    return (
      <Unavailable>
        <div>
          <Brand />
          {gone ? (
            <>
              <h1>Este acesso não está disponível</h1>
              <p>
                O QR pode ter sido revogado, ou a residência não está mais disponível. Peça à
                portaria um código atualizado.
              </p>
            </>
          ) : (
            <>
              <h1>Não foi possível carregar</h1>
              <Notice tone="danger">{errorMessage(query.error)}</Notice>
              <Button intent="neutral" onClick={() => query.refetch()}>
                Tentar novamente
              </Button>
            </>
          )}
        </div>
      </Unavailable>
    )
  }

  const { condo, house, gate, urls, geometry } = query.data
  const title = `Quadra ${house.block} · Casa ${house.number}`
  const gatePoint: LatLng | null =
    gate && gate.lat !== null && gate.lng !== null ? [gate.lat, gate.lng] : null

  return (
    <Page>
      <App>
        <Head>
          <div className="top">
            <Brand tone="light" />
          </div>
          <span className="status">DESTINO IDENTIFICADO</span>
          <h1>{title}</h1>
          <p>{condo.name}</p>
        </Head>
        <Content>
          <Destination>
            <div className="eyebrow">INFORMAÇÕES DE ENTREGA</div>
            <h2>
              Casa {house.number} · Quadra {house.block}
            </h2>
            <div className="line">
              <MapPin size={16} aria-hidden="true" />
              {gate ? gate.name : 'Portaria não especificada'}
            </div>
            <div className="line">
              <Milestone size={16} aria-hidden="true" />
              {house.reference || 'Sem ponto de referência adicional'}
            </div>
          </Destination>

          <SectionTitle>
            <h3>Mapa do destino</h3>
            <span>{geometry ? 'Percurso verificado' : 'Sem rota interna verificada'}</span>
          </SectionTitle>
          <div ref={mapSection}>
            <MapView
              target={[house.lat, house.lng]}
              targetLabel={`Destino: ${title}`}
              gate={gate && gatePoint ? { name: gate.name, point: gatePoint } : null}
              route={geometry}
              userPoint={userPoint}
              recenterKey={recenterKey}
            />
          </div>
          <Caption id="gps-message" role="status">
            {caption}
          </Caption>
          <GpsActions>
            <Button intent="neutral" icon={false} onClick={locate}>
              <LocateFixed size={16} aria-hidden="true" />
              Minha localização
            </Button>
            <Button intent="neutral" icon={false} onClick={stop}>
              <Square size={14} aria-hidden="true" />
              Parar GPS
            </Button>
          </GpsActions>

          <SectionTitle>
            <h3>Escolha como navegar</h3>
          </SectionTitle>
          <NavList>
            <a href={urls.google} target="_blank" rel="noopener noreferrer">
              <span className="icon">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <div className="text">
                <strong>Google Maps</strong>
                <small>Abrir direções no aplicativo</small>
              </div>
              <ChevronRight className="chev" size={18} aria-hidden="true" />
            </a>
            <a href={urls.waze} target="_blank" rel="noopener noreferrer">
              <span className="icon">
                <Navigation size={20} aria-hidden="true" />
              </span>
              <div className="text">
                <strong>Waze</strong>
                <small>Abrir navegação até o destino</small>
              </div>
              <ChevronRight className="chev" size={18} aria-hidden="true" />
            </a>
            <a href={urls.apple} target="_blank" rel="noopener noreferrer">
              <span className="icon">
                <Navigation2 size={20} aria-hidden="true" />
              </span>
              <div className="text">
                <strong>Apple Mapas</strong>
                <small>Abrir direções se compatível</small>
              </div>
              <ChevronRight className="chev" size={18} aria-hidden="true" />
            </a>
            <button type="button" onClick={showInternal}>
              <span className="icon">
                <MapIcon size={20} aria-hidden="true" />
              </span>
              <div className="text">
                <strong>Mapa CondoRoute</strong>
                <small>Visualizar destino e trajetos verificados</small>
              </div>
              <ChevronRight className="chev" size={18} aria-hidden="true" />
            </button>
          </NavList>
          <Notice tone="warning">
            As ruas internas podem não existir no aplicativo escolhido. Confirme a casa e o acesso
            indicado pela portaria.
          </Notice>
        </Content>
      </App>
    </Page>
  )
}
