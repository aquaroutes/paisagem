import { useState } from 'react'
import MapaPontos from './MapaPontos.jsx'
import Icone from '../../components/Icones.jsx'
import { Link } from '../../lib/router.jsx'
import { useDados } from '../../context/DadosContext.jsx'
import { STATUS_PONTO, rotuloTipoAgua } from '../../Services/pontoService'

export default function PaginaPontos() {
  const { pontos } = useDados()
  const [foco, setFoco] = useState(null)

  return (
    <div className="pagina">
      <div className="pagina__cab">
        <div>
          <h1>Pontos de coleta</h1>
          <p>{pontos.length} pontos cadastrados</p>
        </div>
        <Link to="/pontos/novo" className="botao botao--primario">
          <Icone nome="maisQuadro" tamanho={20} /> Novo ponto
        </Link>
      </div>
      <div className="pontos">
        <div className="cartao pontos__mapa">
          <MapaPontos pontos={pontos} foco={foco} corPorStatus aoEscolher={setFoco} />
        </div>
        <ul className="cartao pontos__lista">
          {pontos.map((p) => (
            <li key={p.codigoPonto} className={foco?.codigoPonto === p.codigoPonto ? 'is-ativo' : ''}>
              <button type="button" onClick={() => setFoco(p)}>
                <span className="ponto-cor" style={{ background: STATUS_PONTO[p.status]?.cor ?? '#0f8590' }} />
                <span>
                  <strong>{p.nome}</strong>
                  <small>{p.codigoPonto} · {rotuloTipoAgua(p.tipoAgua)}</small>
                </span>
              </button>
              <Link to={`/pontos/${p.codigoPonto}`} aria-label={`Detalhes de ${p.nome}`}>
                <Icone nome="seta" tamanho={18} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="legenda">
        {Object.values(STATUS_PONTO).filter((s) => s.label !== 'Coletado').map((s) => (
          <span key={s.label}><i className="ponto-cor" style={{ background: s.cor }} />{s.label}</span>
        ))}
      </p>
    </div>
  )
}
