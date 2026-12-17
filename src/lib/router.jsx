import { useEffect, useState } from 'react'

// Roteador mínimo baseado em hash (#/rota?x=y), sem dependências extras.
function ler() {
  const bruto = window.location.hash.replace(/^#/, '') || '/'
  const [path, busca = ''] = bruto.split('?')
  return { path: path || '/', query: new URLSearchParams(busca) }
}

export function useRota() {
  const [rota, setRota] = useState(ler)
  useEffect(() => {
    const aoMudar = () => {
      setRota(ler())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [])
  return rota
}

export const navegar = (destino) => {
  window.location.hash = destino
}

export function Link({ to, children, ...resto }) {
  return (
    <a href={`#${to}`} {...resto}>
      {children}
    </a>
  )
}

export function useMediaQuery(consulta) {
  const [ok, setOk] = useState(() => window.matchMedia(consulta).matches)
  useEffect(() => {
    const m = window.matchMedia(consulta)
    const f = () => setOk(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [consulta])
  return ok
}

export function useOnline() {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
    }
  }, [])
  return online
}
