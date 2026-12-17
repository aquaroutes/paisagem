// Regras de coletas, etapas de rastreamento e histórico (dados-demo).
import coletasDemo from '../../dados-demo/coletas.json'
import historicoDemo from '../../dados-demo/historico.json'

export const ETAPAS = [
  { id: 'coleta', passo: 'Coleta', badge: 'Coletada' },
  { id: 'transporte', passo: 'Transporte', badge: 'Em transporte' },
  { id: 'laboratorio', passo: 'Recebimento no laboratório', badge: 'No laboratório' },
  { id: 'analise', passo: 'Análise', badge: 'Em análise' },
  { id: 'resultado', passo: 'Resultado', badge: 'Resultado disponível' },
]

export const indiceEtapa = (id) => ETAPAS.findIndex((e) => e.id === id)
export const rotuloEtapa = (id) => ETAPAS[indiceEtapa(id)]?.badge ?? id
export const proximaEtapa = (id) => ETAPAS[indiceEtapa(id) + 1]?.id ?? null

const temResultados = (c) => c.resultados && Object.values(c.resultados).every((v) => v !== null)

// Os dados demo não trazem a etapa: ela é derivada do preenchimento dos resultados.
function etapaDerivada(c, i) {
  if (temResultados(c)) return 'resultado'
  return ['coleta', 'transporte', 'laboratorio', 'analise'][i % 4]
}

export function montarColetas(estado) {
  const todas = [...coletasDemo.map((c, i) => ({ ...c, etapa: etapaDerivada(c, i) })), ...estado.coletasNovas]
  return todas
    .map((c) => {
      const etapa = estado.etapas[c.codigoAmostra] ?? c.etapa
      const sync = estado.sync[c.codigoAmostra] ?? c.sync ?? (etapa === 'coleta' ? 'pendente' : 'sincronizado')
      return { ...c, etapa, sync }
    })
    .sort((a, b) => new Date(b.dataHora) - new Date(a.dataHora))
}

export function montarEventos(estado) {
  const base = historicoDemo.flatMap((h) => h.eventos.map((e) => ({ ...e, codigoAmostra: h.codigoAmostra })))
  return [...base, ...estado.eventosNovos].sort((a, b) => new Date(b.dataHora) - new Date(a.dataHora))
}

export function gerarCodigoAmostra(pontoId, quando, coletas) {
  const dia = `${quando.getFullYear()}${String(quando.getMonth() + 1).padStart(2, '0')}${String(quando.getDate()).padStart(2, '0')}`
  const prefixo = `AQR-${dia}-${pontoId}-`
  const seq = coletas.filter((c) => c.codigoAmostra.startsWith(prefixo)).length + 1
  return `${prefixo}${String(seq).padStart(3, '0')}`
}

export function contarPorEtapa(coletas) {
  const n = (...ids) => coletas.filter((c) => ids.includes(c.etapa)).length
  return {
    coletadas: coletas.length,
    transporte: n('transporte'),
    laboratorio: n('laboratorio', 'analise'),
    resultados: n('resultado'),
    aguardandoEnvio: coletas.filter((c) => c.sync === 'pendente').length,
  }
}

export function exportarCsv(coletas) {
  const cab = ['codigoAmostra', 'pontoId', 'dataHora', 'responsavel', 'tipoAgua', 'etapa', 'cloroResidual', 'ph', 'turbidez', 'temperatura', 'observacoes']
  const linhas = coletas.map((c) =>
    [c.codigoAmostra, c.pontoId, c.dataHora, c.responsavel, c.tipoAgua, c.etapa, c.resultados?.cloroResidual, c.resultados?.ph, c.resultados?.turbidez, c.resultados?.temperatura, c.observacoes]
      .map((v) => `"${String(v ?? '').replaceAll('"', '""')}"`)
      .join(';'),
  )
  return '\ufeff' + [cab.join(';'), ...linhas].join('\n')
}
