// Acesso aos dados dos pontos de coleta (pasta dados-demo).
// Futuramente, as funções abaixo passam a chamar a API.
import pontosDemo from '../../dados-demo/pontos.json'

export const TIPOS_AGUA = [
  { id: 'bruta', label: 'Água bruta' },
  { id: 'tratada', label: 'Água tratada' },
  { id: 'poco', label: 'Poço' },
]

export const TIPOS_RESERVATORIO = ['Rio', 'Açude', 'Escola', 'Reservatório', 'Outro']

export const STATUS_PONTO = {
  pendente: { label: 'Pendente', cor: '#d9831f' },
  atrasado: { label: 'Atrasado', cor: '#c4443f' },
  coletado: { label: 'Coletado', cor: '#1f8a4c' },
}

export const rotuloTipoAgua = (id) => TIPOS_AGUA.find((t) => t.id === id)?.label ?? id ?? '—'

export function listarPontos(pontosNovos = []) {
  return [...pontosDemo, ...pontosNovos]
}

export function obterPonto(codigo, pontos) {
  return pontos.find((p) => p.codigoPonto === codigo)
}

export function criarPonto(dados, pontos) {
  const maior = pontos.reduce((m, p) => Math.max(m, Number(p.codigoPonto.replace(/\D/g, ''))), 0)
  const numero = maior + 1
  return {
    id: String(pontos.length + 1),
    codigoPonto: `P${String(numero).padStart(2, '0')}`,
    nome: dados.nome.trim(),
    tipoReservatorio: dados.tipoReservatorio || null,
    tipoAgua: dados.tipoAgua,
    latitude: Number(dados.latitude),
    longitude: Number(dados.longitude),
    referencia: dados.referencia?.trim() || '',
    status: dados.status || 'pendente',
  }
}
