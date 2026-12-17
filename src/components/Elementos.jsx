import Icone from './Icones'
import { ETAPAS, indiceEtapa, rotuloEtapa } from '../Services/coletaService'

const TOM_ETAPA = { coleta: 'verde', transporte: 'azul', laboratorio: 'azul', analise: 'laranja', resultado: 'verde' }

export function EtapaBadge({ etapa }) {
  return (
    <span className={`badge badge--${TOM_ETAPA[etapa]}`}>
      <i aria-hidden="true" />
      {rotuloEtapa(etapa)}
    </span>
  )
}

export function SyncBadge({ sync }) {
  const ok = sync === 'sincronizado'
  return <span className={`pilula ${ok ? 'pilula--ok' : 'pilula--pendente'}`}>{ok ? 'Sincronizado' : 'Pendente'}</span>
}

export function Rastreio({ etapa }) {
  const atual = indiceEtapa(etapa)
  return (
    <ol className="rastreio">
      {ETAPAS.map((e, i) => {
        const feito = i <= atual
        return (
          <li key={e.id} className={`rastreio__passo ${feito ? 'is-feito' : ''} ${i < atual ? 'liga-feita' : ''}`} aria-current={i === atual ? 'step' : undefined}>
            <span className="rastreio__marca">{feito && <Icone nome="check" tamanho={26} strokeWidth={2.4} />}</span>
            <span className="rastreio__nome">{e.passo}</span>
          </li>
        )
      })}
    </ol>
  )
}

export function Vazio({ titulo, texto, children }) {
  return (
    <div className="vazio">
      <strong>{titulo}</strong>
      {texto && <p>{texto}</p>}
      {children}
    </div>
  )
}
