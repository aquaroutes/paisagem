// Obtém a localização do dispositivo com a API de Geolocalização do navegador.
import { useCallback, useState } from 'react'

export default function useGeolocalizacao() {
  const [coordenadas, setCoordenadas] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)

  const obter = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setErro('Este dispositivo não oferece localização.')
      return
    }
    setCarregando(true)
    setErro(null)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoordenadas({ latitude: pos.coords.latitude, longitude: pos.coords.longitude })
        setCarregando(false)
      },
      (e) => {
        setErro(e.code === 1 ? 'Permissão de localização negada. Informe as coordenadas manualmente.' : 'Não foi possível obter a localização. Tente novamente.')
        setCarregando(false)
      },
      { enableHighAccuracy: true, timeout: 15000 },
    )
  }, [])

  return { coordenadas, carregando, erro, obter }
}
