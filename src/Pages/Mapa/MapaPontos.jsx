// Mapa dos pontos de coleta (Leaflet + OpenStreetMap).
import { useEffect, useMemo } from 'react'
import L from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { Link } from '../../lib/router.jsx'
import { STATUS_PONTO, rotuloTipoAgua } from '../../Services/pontoService'

const TEAL = '#0f8590'

function criarIcone(cor) {
  return L.divIcon({
    className: 'pino-mapa',
    html: `<svg width="34" height="44" viewBox="0 0 34 44"><path d="M17 43C17 43 3 28 3 16a14 14 0 0 1 28 0c0 12-14 27-14 27z" fill="${cor}" stroke="#fff" stroke-width="2"/><circle cx="17" cy="16" r="5.5" fill="#fff"/></svg>`,
    iconSize: [34, 44],
    iconAnchor: [17, 42],
    popupAnchor: [0, -38],
  })
}

function Enquadrar({ pontos, foco }) {
  const mapa = useMap()
  useEffect(() => {
    if (foco) {
      mapa.setView([foco.latitude, foco.longitude], Math.max(mapa.getZoom(), 11))
    } else if (pontos.length) {
      mapa.fitBounds(pontos.map((p) => [p.latitude, p.longitude]), { padding: [28, 28], maxZoom: 12 })
    }
  }, [pontos, foco, mapa])
  return null
}

export default function MapaPontos({ pontos, foco = null, compacto = false, corPorStatus = false, aoEscolher }) {
  const icones = useMemo(() => {
    const m = { padrao: criarIcone(TEAL) }
    Object.entries(STATUS_PONTO).forEach(([id, s]) => (m[id] = criarIcone(s.cor)))
    return m
  }, [])

  return (
    <MapContainer
      className="mapa"
      center={[-5.4, -36.5]}
      zoom={8}
      zoomControl={!compacto}
      scrollWheelZoom={!compacto}
      dragging={!compacto}
      doubleClickZoom={!compacto}
      touchZoom={!compacto}
      attributionControl={!compacto}
    >
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Enquadrar pontos={pontos} foco={foco} />
      {pontos.map((p) => (
        <Marker
          key={p.codigoPonto}
          position={[p.latitude, p.longitude]}
          icon={corPorStatus ? (icones[p.status] ?? icones.padrao) : icones.padrao}
          eventHandlers={aoEscolher ? { click: () => aoEscolher(p) } : undefined}
        >
          {!compacto && (
            <Popup>
              <strong>{p.nome}</strong>
              <br />
              {p.codigoPonto} · {rotuloTipoAgua(p.tipoAgua)}
              <br />
              <Link to={`/pontos/${p.codigoPonto}`}>Ver detalhes</Link>
            </Popup>
          )}
        </Marker>
      ))}
    </MapContainer>
  )
}
