import { useState } from 'react'
import { EtapaBadge, SyncBadge, Vazio } from '../../components/Elementos.jsx'
import Icone from '../../components/Icones.jsx'
import { Link, navegar } from '../../lib/router.jsx'
import { useDados } from '../../context/DadosContext.jsx'
import { ETAPAS } from '../../Services/coletaService'
import { dataCurta, nomePonto } from '../../lib/format'

const FILTROS = [{ id: 'todas', rotulo: 'Todas' }, ...ETAPAS.map((e) => ({ id: e.id, rotulo: e.badge }))]

// `etapasFixas` limita a lista (telas "Em análise" e "Resultados").
export default function Amostras({ titulo = 'Amostras', subtitulo = 'Todas as amostras coletadas', etapasFixas, query }) {
  const { coletas } = useDados()
  const inicial = query?.get('etapa') ?? 'todas'
  const [filtro, setFiltro] = useState(FILTROS.some((f) => f.id === inicial) ? inicial : 'todas')
  const soPendentes = query?.get('sync') === 'pendente'

  let lista = coletas
  if (etapasFixas) lista = lista.filter((c) => etapasFixas.includes(c.etapa))
  else if (filtro === 'laboratorio') lista = lista.filter((c) => c.etapa === 'laboratorio' || c.etapa === 'analise')
  else if (filtro !== 'todas') lista = lista.filter((c) => c.etapa === filtro)
  if (soPendentes) lista = lista.filter((c) => c.sync === 'pendente')

  return (
    <div className="pagina">
      <div className="pagina__cab">
        <div>
          <h1>{soPendentes ? 'Aguardando envio' : titulo}</h1>
          <p>{lista.length} {lista.length === 1 ? 'amostra' : 'amostras'}. {subtitulo}</p>
        </div>
        <Link to="/nova-coleta" className="botao botao--primario"><Icone nome="maisQuadro" tamanho={20} /> Nova coleta</Link>
      </div>

      {!etapasFixas && (
        <div className="filtros" role="group" aria-label="Filtrar por etapa">
          {FILTROS.map((f) => (
            <button key={f.id} type="button" className={`filtro ${filtro === f.id && !soPendentes ? 'is-ativo' : ''}`} aria-pressed={filtro === f.id} onClick={() => { setFiltro(f.id); if (soPendentes) navegar('/amostras') }}>
              {f.rotulo}
            </button>
          ))}
        </div>
      )}

      {lista.length === 0 ? (
        <Vazio titulo="Nenhuma amostra aqui" texto="Quando houver amostras nesta etapa, elas aparecem nesta lista.">
          <Link to="/nova-coleta" className="botao botao--primario">Registrar coleta</Link>
        </Vazio>
      ) : (
        <div className="cartao">
          <div className="tabela-rolagem">
            <table className="tabela">
              <thead><tr><th>Código</th><th>Ponto de coleta</th><th>Responsável</th><th>Data da coleta</th><th>Etapa atual</th><th>Envio</th><th>Ação</th></tr></thead>
              <tbody>
                {lista.map((c) => (
                  <tr key={c.codigoAmostra}>
                    <td><strong>{c.codigoAmostra}</strong></td>
                    <td>{nomePonto(c.pontoId)}</td>
                    <td>{c.responsavel}</td>
                    <td>{dataCurta(c.dataHora)}</td>
                    <td><EtapaBadge etapa={c.etapa} /></td>
                    <td><SyncBadge sync={c.sync} /></td>
                    <td><Link to={`/amostras/${c.codigoAmostra}`} className="botao botao--mini">Ver detalhes</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
