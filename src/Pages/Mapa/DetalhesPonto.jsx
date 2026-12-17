import MapaPontos from './MapaPontos.jsx'
import Icone from '../../components/Icones.jsx'
import { EtapaBadge, Vazio } from '../../components/Elementos.jsx'
import { Link } from '../../lib/router.jsx'
import { useDados } from '../../context/DadosContext.jsx'
import { STATUS_PONTO, obterPonto, rotuloTipoAgua } from '../../Services/pontoService'
import { dataCurta, nomePonto } from '../../lib/format'

export default function DetalhesPonto({ codigo }) {
  const { pontos, coletas } = useDados()
  const ponto = obterPonto(codigo, pontos)

  if (!ponto) {
    return (
      <div className="pagina">
        <Vazio titulo="Ponto não encontrado" texto={`Não existe ponto com o código ${codigo}.`}>
          <Link to="/pontos" className="botao botao--primario">Voltar aos pontos</Link>
        </Vazio>
      </div>
    )
  }

  const doPonto = coletas.filter((c) => c.pontoId === ponto.codigoPonto).slice(0, 5)
  const status = STATUS_PONTO[ponto.status]

  return (
    <div className="pagina">
      <Link to="/pontos" className="voltar"><Icone nome="voltar" tamanho={18} /> Pontos de coleta</Link>
      <div className="pagina__cab">
        <div>
          <h1>{ponto.nome}</h1>
          <p>{nomePonto(ponto.codigoPonto)} · {ponto.codigoPonto}</p>
        </div>
        <Link to={`/nova-coleta?ponto=${ponto.codigoPonto}`} className="botao botao--primario">
          <Icone nome="maisQuadro" tamanho={20} /> Coletar neste ponto
        </Link>
      </div>
      <div className="duas-colunas">
        <section className="cartao">
          <h2>Informações</h2>
          <dl className="dados">
            <div><dt>Tipo de água</dt><dd>{rotuloTipoAgua(ponto.tipoAgua)}</dd></div>
            <div><dt>Reservatório</dt><dd>{ponto.tipoReservatorio ?? 'Não informado'}</dd></div>
            <div><dt>Latitude</dt><dd>{ponto.latitude.toFixed(6)}</dd></div>
            <div><dt>Longitude</dt><dd>{ponto.longitude.toFixed(6)}</dd></div>
            <div><dt>Status da coleta</dt><dd><span className="ponto-cor" style={{ background: status?.cor }} /> {status?.label ?? ponto.status}</dd></div>
            <div className="dados__largo"><dt>Referência</dt><dd>{ponto.referencia || '—'}</dd></div>
          </dl>
        </section>
        <section className="cartao cartao--mapa">
          <MapaPontos pontos={[ponto]} foco={ponto} corPorStatus />
        </section>
      </div>
      <section className="cartao">
        <h2>Últimas coletas neste ponto</h2>
        {doPonto.length === 0 ? (
          <p className="mudo">Nenhuma coleta registrada neste ponto ainda.</p>
        ) : (
          <ul className="linhas">
            {doPonto.map((c) => (
              <li key={c.codigoAmostra}>
                <Link to={`/amostras/${c.codigoAmostra}`}>{c.codigoAmostra}</Link>
                <span>{dataCurta(c.dataHora)}</span>
                <EtapaBadge etapa={c.etapa} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
