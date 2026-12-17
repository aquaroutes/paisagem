import { useState } from 'react'
import Icone from '../../components/Icones.jsx'
import { EtapaBadge, Rastreio } from '../../components/Elementos.jsx'
import MapaPontos from '../Mapa/MapaPontos.jsx'
import { Link, navegar } from '../../lib/router.jsx'
import { useDados } from '../../context/DadosContext.jsx'
import { contarPorEtapa } from '../../Services/coletaService'
import { dataCurta, dataHora, nomePonto, pad2 } from '../../lib/format'
import PaginaPontos from '../Mapa/PaginaPontos.jsx'

export default function InicioDesktop() {
  const { coletas, pontos, eventos } = useDados()
  const [escolhida, setEscolhida] = useState(null)
  const total = contarPorEtapa(coletas)
  const recentes = coletas.slice(0, 3)
  const foco = coletas.find((c) => c.codigoAmostra === escolhida) ?? recentes[0]
  const ultimas = eventos.slice(0, 3)

  const kpis = [
    { valor: total.coletadas, rotulo: 'Coletadas', to: '/amostras' },
    { valor: total.transporte, rotulo: 'Em transporte', to: '/amostras?etapa=transporte' },
    { valor: total.laboratorio, rotulo: 'No laboratório', to: '/amostras?etapa=laboratorio' },
    { valor: total.resultados, rotulo: 'Resultados disponíveis', to: '/resultados' },
  ]

  return (
    <div className="inicio-desk">
      <header className="inicio-desk__titulo">
        <h1>Rastreamento de amostras</h1>
        <p>Acompanhe cada amostra da coleta ao resultado</p>
      </header>

      <div className="kpis">
        {kpis.map((k) => (
          <Link key={k.rotulo} to={k.to} className="kpi">
            <strong>{pad2(k.valor)}</strong>
            <small>{k.rotulo}</small>
          </Link>
        ))}
      </div>

      <div className="inicio-desk__grade">
        <Link to="/nova-coleta" className="cta">
          <Icone nome="prancheta" tamanho={26} />
          <span>Registrar nova coleta</span>
          <Icone nome="seta" tamanho={24} />
        </Link>

        <section className="cartao inicio-desk__tabela">
          <div className="cartao__cab">
            <h2>Amostras recentes</h2>
            <Link to="/amostras" className="link-seta">Ver todas</Link>
          </div>
          <div className="tabela-rolagem">
            <table className="tabela">
              <thead>
                <tr><th>Código</th><th>Ponto de coleta</th><th>Responsável</th><th>Data da coleta</th><th>Etapa atual</th><th>Ação</th></tr>
              </thead>
              <tbody>
                {recentes.map((c) => (
                  <tr key={c.codigoAmostra} className={foco?.codigoAmostra === c.codigoAmostra ? 'is-foco' : ''} onClick={() => setEscolhida(c.codigoAmostra)}>
                    <td><strong>{c.codigoAmostra}</strong></td>
                    <td>{nomePonto(c.pontoId)}</td>
                    <td>{c.responsavel}</td>
                    <td>{dataCurta(c.dataHora)}</td>
                    <td><EtapaBadge etapa={c.etapa} /></td>
                    <td><button type="button" className="botao botao--mini" onClick={() => navegar(`/amostras/${c.codigoAmostra}`)}>Ver detalhes</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="cartao inicio-desk__mapa">
          <h2>Pontos de coleta</h2>
          <Link to="/pontos" className="link-seta">
          <div className="inicio-desk__mapa-quadro"><MapaPontos pontos={pontos} compacto /></div>
          </Link>
        </section>

        <section className="cartao inicio-desk__etapas">
          <h2>Etapas do rastreamento</h2>
          {foco && <p className="mudo">Amostra {foco.codigoAmostra}</p>}
          {foco && <Rastreio etapa={foco.etapa} />}
        </section>

        <section className="cartao inicio-desk__updates">
          <div className="cartao__cab">
            <h2>Últimas atualizações</h2>
            <Link to="/historico" className="link-seta">Ver histórico</Link>
          </div>
          <ul className="linha-tempo">
            {ultimas.map((e, i) => (
              <li key={`${e.codigoAmostra}-${e.dataHora}-${i}`}>
                <strong>{dataHora(e.dataHora)}</strong>
                <span>{e.acao} · {e.codigoAmostra}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
