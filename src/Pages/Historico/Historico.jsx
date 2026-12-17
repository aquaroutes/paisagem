import { useState } from 'react'
import { Link } from '../../lib/router.jsx'
import { useDados } from '../../context/DadosContext.jsx'
import { dataHora } from '../../lib/format'

const PASSO = 30

export default function Historico() {
  const { eventos } = useDados()
  const [visiveis, setVisiveis] = useState(PASSO)

  return (
    <div className="pagina pagina--estreita">
      <div className="pagina__cab"><div><h1>Histórico</h1><p>Tudo o que aconteceu com as amostras, do mais recente ao mais antigo</p></div></div>
      <section className="cartao">
        <ul className="linha-tempo">
          {eventos.slice(0, visiveis).map((e, i) => (
            <li key={`${e.codigoAmostra}-${e.dataHora}-${i}`}>
              <strong>{dataHora(e.dataHora)}</strong>
              <span>
                {e.acao}
                {e.valorNovo !== null && e.valorNovo !== undefined && e.campo !== 'etapa' ? `: ${String(e.valorNovo).replace('.', ',')}` : ''}
                {' · '}<Link to={`/amostras/${e.codigoAmostra}`}>{e.codigoAmostra}</Link> · {e.usuario}
              </span>
            </li>
          ))}
        </ul>
        {visiveis < eventos.length && (
          <button type="button" className="botao botao--contorno" onClick={() => setVisiveis((v) => v + PASSO)}>Mostrar mais</button>
        )}
      </section>
    </div>
  )
}
