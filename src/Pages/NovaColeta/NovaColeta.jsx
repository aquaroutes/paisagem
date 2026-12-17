import { useState } from 'react'
import Icone from '../../components/Icones.jsx'
import { Link, navegar } from '../../lib/router.jsx'
import { useDados } from '../../context/DadosContext.jsx'
import { TIPOS_AGUA } from '../../Services/pontoService'
import { nomePonto, paraInputDataHora } from '../../lib/format'

const RESULTADOS = [
  { id: 'ph', rotulo: 'pH', passo: '0.1', min: 0, max: 14 },
  { id: 'cloroResidual', rotulo: 'Cloro residual (mg/L)', passo: '0.1', min: 0, max: 20 },
  { id: 'turbidez', rotulo: 'Turbidez (uT)', passo: '0.1', min: 0, max: 1000 },
  { id: 'temperatura', rotulo: 'Temperatura (°C)', passo: '0.1', min: 0, max: 60 },
]

export default function NovaColeta({ query }) {
  const { pontos, usuario, registrarColeta } = useDados()
  const pontoInicial = pontos.find((p) => p.codigoPonto === query?.get('ponto'))
  const [f, setF] = useState({
    pontoId: pontoInicial?.codigoPonto ?? '',
    tipoAgua: pontoInicial?.tipoAgua ?? '',
    dataHora: paraInputDataHora(),
    observacoes: '',
    ph: '', cloroResidual: '', turbidez: '', temperatura: '',
  })
  const [erros, setErros] = useState({})

  const muda = (campo) => (e) => setF((s) => ({ ...s, [campo]: e.target.value }))
  const escolhePonto = (e) => {
    const p = pontos.find((x) => x.codigoPonto === e.target.value)
    setF((s) => ({ ...s, pontoId: e.target.value, tipoAgua: p?.tipoAgua ?? s.tipoAgua }))
  }

  function enviar(e) {
    e.preventDefault()
    const novos = {}
    if (!f.pontoId) novos.pontoId = 'Escolha o ponto de coleta.'
    if (!f.tipoAgua) novos.tipoAgua = 'Escolha o tipo de água.'
    if (!f.dataHora) novos.dataHora = 'Informe a data e a hora.'
    RESULTADOS.forEach((r) => {
      if (f[r.id] === '') return
      const v = Number(f[r.id].replace(',', '.'))
      if (Number.isNaN(v) || v < r.min || v > r.max) novos[r.id] = `Valor entre ${r.min} e ${r.max}.`
    })
    setErros(novos)
    if (Object.keys(novos).length) return

    const resultados = {}
    RESULTADOS.forEach((r) => (resultados[r.id] = f[r.id] === '' ? null : Number(f[r.id].replace(',', '.'))))
    const codigo = registrarColeta({ pontoId: f.pontoId, tipoAgua: f.tipoAgua, dataHora: f.dataHora, observacoes: f.observacoes.trim(), resultados })
    navegar(`/amostras/${codigo}`)
  }

  return (
    <div className="pagina pagina--estreita">
      <div className="pagina__cab"><div><h1>Nova coleta</h1><p>Registre uma nova amostra. Ela fica pendente até a próxima sincronização.</p></div></div>
      <form className="cartao formulario" onSubmit={enviar} noValidate>
        <div className="formulario__grade">
          <label className="campo">
            <span>Ponto de coleta</span>
            <select value={f.pontoId} onChange={escolhePonto} aria-invalid={!!erros.pontoId}>
              <option value="">Selecione</option>
              {pontos.map((p) => <option key={p.codigoPonto} value={p.codigoPonto}>{nomePonto(p.codigoPonto)} · {p.nome}</option>)}
            </select>
            {erros.pontoId && <em>{erros.pontoId}</em>}
          </label>
          <label className="campo">
            <span>Tipo de água</span>
            <select value={f.tipoAgua} onChange={muda('tipoAgua')} aria-invalid={!!erros.tipoAgua}>
              <option value="">Selecione</option>
              {TIPOS_AGUA.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
            {erros.tipoAgua && <em>{erros.tipoAgua}</em>}
          </label>
          <label className="campo">
            <span>Data e hora</span>
            <input type="datetime-local" value={f.dataHora} onChange={muda('dataHora')} aria-invalid={!!erros.dataHora} />
            {erros.dataHora && <em>{erros.dataHora}</em>}
          </label>
          <label className="campo">
            <span>Responsável</span>
            <input value={usuario.nome} readOnly />
          </label>
        </div>

        <fieldset className="grupo">
          <legend>Medições de campo (opcional)</legend>
          <div className="formulario__grade">
            {RESULTADOS.map((r) => (
              <label className="campo" key={r.id}>
                <span>{r.rotulo}</span>
                <input inputMode="decimal" value={f[r.id]} onChange={muda(r.id)} aria-invalid={!!erros[r.id]} />
                {erros[r.id] && <em>{erros[r.id]}</em>}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="campo">
          <span>Observações</span>
          <textarea rows="3" value={f.observacoes} onChange={muda('observacoes')} placeholder="Ex.: água turva após chuva" />
        </label>

        <div className="formulario__acoes">
          <Link to="/" className="botao botao--contorno">Cancelar</Link>
          <button type="submit" className="botao botao--primario">Registrar coleta <Icone nome="seta" tamanho={18} /></button>
        </div>
      </form>
    </div>
  )
}
