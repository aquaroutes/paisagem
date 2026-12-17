import { useEffect, useState } from 'react'
import useGeolocalizacao from './useGeolocalizacao.js'
import Icone from '../../components/Icones.jsx'
import { Link, navegar } from '../../lib/router.jsx'
import { useDados } from '../../context/DadosContext.jsx'
import { TIPOS_AGUA, TIPOS_RESERVATORIO } from '../../Services/pontoService'

const INICIAL = { nome: '', latitude: '', longitude: '', tipoAgua: 'tratada', tipoReservatorio: '', status: 'pendente', referencia: '' }

export default function CadastroPonto() {
  const { adicionarPonto } = useDados()
  const [f, setF] = useState(INICIAL)
  const [erros, setErros] = useState({})
  const { coordenadas, carregando, erro, obter } = useGeolocalizacao()

  useEffect(() => {
    if (coordenadas) setF((s) => ({ ...s, latitude: coordenadas.latitude.toFixed(6), longitude: coordenadas.longitude.toFixed(6) }))
  }, [coordenadas])

  const muda = (campo) => (e) => setF((s) => ({ ...s, [campo]: e.target.value }))

  function enviar(e) {
    e.preventDefault()
    const novos = {}
    if (!f.nome.trim()) novos.nome = 'Informe o nome do ponto.'
    const lat = Number(f.latitude)
    const lng = Number(f.longitude)
    if (f.latitude === '' || Number.isNaN(lat) || lat < -90 || lat > 90) novos.latitude = 'Latitude entre -90 e 90.'
    if (f.longitude === '' || Number.isNaN(lng) || lng < -180 || lng > 180) novos.longitude = 'Longitude entre -180 e 180.'
    setErros(novos)
    if (Object.keys(novos).length) return
    const ponto = adicionarPonto(f)
    navegar(`/pontos/${ponto.codigoPonto}`)
  }

  return (
    <div className="pagina pagina--estreita">
      <Link to="/pontos" className="voltar"><Icone nome="voltar" tamanho={18} /> Pontos de coleta</Link>
      <div className="pagina__cab"><div><h1>Novo ponto de coleta</h1><p>Cadastre o local e as coordenadas.</p></div></div>
      <form className="cartao formulario" onSubmit={enviar} noValidate>
        <label className="campo">
          <span>Nome do ponto</span>
          <input value={f.nome} onChange={muda('nome')} aria-invalid={!!erros.nome} placeholder="Ex.: Poço da escola" />
          {erros.nome && <em>{erros.nome}</em>}
        </label>
        <div className="formulario__grade">
          <label className="campo">
            <span>Tipo de água</span>
            <select value={f.tipoAgua} onChange={muda('tipoAgua')}>
              {TIPOS_AGUA.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </label>
          <label className="campo">
            <span>Tipo de reservatório</span>
            <select value={f.tipoReservatorio} onChange={muda('tipoReservatorio')}>
              <option value="">Não se aplica</option>
              {TIPOS_RESERVATORIO.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="campo">
            <span>Latitude</span>
            <input inputMode="decimal" value={f.latitude} onChange={muda('latitude')} aria-invalid={!!erros.latitude} placeholder="-5.637117" />
            {erros.latitude && <em>{erros.latitude}</em>}
          </label>
          <label className="campo">
            <span>Longitude</span>
            <input inputMode="decimal" value={f.longitude} onChange={muda('longitude')} aria-invalid={!!erros.longitude} placeholder="-35.660687" />
            {erros.longitude && <em>{erros.longitude}</em>}
          </label>
        </div>
        <button type="button" className="botao botao--contorno" onClick={obter} disabled={carregando}>
          <Icone nome="alvo" tamanho={18} /> {carregando ? 'Buscando localização…' : 'Usar minha localização'}
        </button>
        {erro && <p className="aviso aviso--erro" role="alert">{erro}</p>}
        <label className="campo">
          <span>Status da coleta</span>
          <select value={f.status} onChange={muda('status')}>
            <option value="pendente">Pendente</option>
            <option value="atrasado">Atrasado</option>
            <option value="coletado">Coletado</option>
          </select>
        </label>
        <label className="campo">
          <span>Referência</span>
          <textarea rows="3" value={f.referencia} onChange={muda('referencia')} placeholder="Ex.: próximo à unidade de saúde" />
        </label>
        <button type="submit" className="botao botao--primario botao--cheio">Salvar ponto</button>
      </form>
    </div>
  )
}
