import Icone from '../../components/Icones.jsx'
import { useDados } from '../../context/DadosContext.jsx'
import { exportarCsv } from '../../Services/coletaService'
import { TIPOS_AGUA } from '../../Services/pontoService'
import { numero } from '../../lib/format'

const media = (lista, campo) => {
  const v = lista.map((c) => c.resultados?.[campo]).filter((x) => typeof x === 'number')
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null
}

export default function Relatorios() {
  const { coletas } = useDados()

  function baixar() {
    const url = URL.createObjectURL(new Blob([exportarCsv(coletas)], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'aquaroutes-amostras.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="pagina">
      <div className="pagina__cab">
        <div><h1>Relatórios</h1><p>Médias dos resultados por tipo de água</p></div>
        <button type="button" className="botao botao--primario" onClick={baixar}><Icone nome="baixar" tamanho={20} /> Exportar CSV</button>
      </div>
      <div className="cartao">
        <div className="tabela-rolagem">
          <table className="tabela">
            <thead><tr><th>Tipo de água</th><th>Amostras</th><th>pH</th><th>Cloro (mg/L)</th><th>Turbidez (uT)</th><th>Temperatura (°C)</th></tr></thead>
            <tbody>
              {TIPOS_AGUA.map((t) => {
                const lista = coletas.filter((c) => c.tipoAgua === t.id)
                return (
                  <tr key={t.id}>
                    <td><strong>{t.label}</strong></td>
                    <td>{lista.length}</td>
                    <td>{numero(media(lista, 'ph'))}</td>
                    <td>{numero(media(lista, 'cloroResidual'))}</td>
                    <td>{numero(media(lista, 'turbidez'))}</td>
                    <td>{numero(media(lista, 'temperatura'))}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
