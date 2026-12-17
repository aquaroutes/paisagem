import Icone from '../../components/Icones.jsx'
import { EtapaBadge, Rastreio, SyncBadge, Vazio } from '../../components/Elementos.jsx'
import { Link } from '../../lib/router.jsx'
import { useDados } from '../../context/DadosContext.jsx'
import { proximaEtapa, rotuloEtapa } from '../../Services/coletaService'
import { obterPonto, rotuloTipoAgua } from '../../Services/pontoService'
import { dataHora, nomePonto, numero } from '../../lib/format'

export default function DetalhesAmostra({ codigo }) {
  const { coletas, eventos, pontos, avancarEtapa } = useDados()
  const c = coletas.find((x) => x.codigoAmostra === codigo)

  if (!c) {
    return (
      <div className="pagina">
        <Vazio titulo="Amostra não encontrada" texto={`Não existe amostra com o código ${codigo}.`}>
          <Link to="/amostras" className="botao botao--primario">Voltar às amostras</Link>
        </Vazio>
      </div>
    )
  }

  const ponto = obterPonto(c.pontoId, pontos)
  const prox = proximaEtapa(c.etapa)
  const historico = eventos.filter((e) => e.codigoAmostra === codigo)
  const r = c.resultados ?? {}

  return (
    <div className="pagina">
      <Link to="/amostras" className="voltar"><Icone nome="voltar" tamanho={18} /> Amostras</Link>
      <div className="pagina__cab">
        <div>
          <h1 className="h1-codigo">{c.codigoAmostra}</h1>
          <p>{nomePonto(c.pontoId)}{ponto ? ` · ${ponto.nome}` : ''}</p>
        </div>
        <div className="pagina__selos"><EtapaBadge etapa={c.etapa} /><SyncBadge sync={c.sync} /></div>
      </div>

      <section className="cartao">
        <h2>Etapas do rastreamento</h2>
        <Rastreio etapa={c.etapa} />
        {prox && (
          <button type="button" className="botao botao--primario" onClick={() => avancarEtapa(c.codigoAmostra)}>
            Marcar como: {rotuloEtapa(prox)}
          </button>
        )}
      </section>

      <div className="duas-colunas">
        <section className="cartao">
          <h2>Dados da coleta</h2>
          <dl className="dados">
            <div><dt>Data e hora</dt><dd>{dataHora(c.dataHora)}</dd></div>
            <div><dt>Responsável</dt><dd>{c.responsavel}</dd></div>
            <div><dt>Tipo de água</dt><dd>{rotuloTipoAgua(c.tipoAgua)}</dd></div>
            <div><dt>Ponto</dt><dd>{ponto ? <Link to={`/pontos/${ponto.codigoPonto}`}>{ponto.nome}</Link> : c.pontoId}</dd></div>
            <div className="dados__largo"><dt>Observações</dt><dd>{c.observacoes || '—'}</dd></div>
          </dl>
        </section>
        <section className="cartao">
          <h2>Resultados</h2>
          <dl className="dados">
            <div><dt>pH</dt><dd>{numero(r.ph)}</dd></div>
            <div><dt>Cloro residual</dt><dd>{numero(r.cloroResidual)} mg/L</dd></div>
            <div><dt>Turbidez</dt><dd>{numero(r.turbidez)} uT</dd></div>
            <div><dt>Temperatura</dt><dd>{numero(r.temperatura)} °C</dd></div>
          </dl>
        </section>
      </div>

      <section className="cartao">
        <h2>Histórico da amostra</h2>
        <ul className="linha-tempo">
          {historico.map((e, i) => (
            <li key={i}><strong>{dataHora(e.dataHora)}</strong><span>{e.acao} · {e.usuario}</span></li>
          ))}
        </ul>
      </section>
    </div>
  )
}
