import Icone from '../../components/Icones.jsx'
import { useOnline } from '../../lib/router.jsx'
import { useDados } from '../../context/DadosContext.jsx'
import { contarPorEtapa } from '../../Services/coletaService'
import { dataHora } from '../../lib/format'

export default function Perfil() {
  const { usuario, coletas, ultimaSync, sincronizar } = useDados()
  const online = useOnline()
  const { aguardandoEnvio } = contarPorEtapa(coletas)
  const minhas = coletas.filter((c) => c.responsavel === usuario.nome).length

  return (
    <div className="pagina pagina--estreita">
      <div className="pagina__cab"><div><h1>Perfil</h1><p>{usuario.email}</p></div></div>
      <section className="cartao">
        <dl className="dados">
          <div><dt>Nome</dt><dd>{usuario.nome}</dd></div>
          <div><dt>Perfil</dt><dd>{usuario.perfil === 'gestor' ? 'Gestor' : 'Funcionário'}</dd></div>
          <div><dt>Coletas registradas por você</dt><dd>{minhas}</dd></div>
          <div><dt>Conexão</dt><dd>{online ? 'Online' : 'Offline'}</dd></div>
        </dl>
      </section>
      <section className="cartao">
        <h2>Sincronização</h2>
        <p className="mudo">Última sincronização: {dataHora(ultimaSync ?? new Date().toISOString())}</p>
        <p>{aguardandoEnvio === 0 ? 'Tudo enviado.' : `${aguardandoEnvio} ${aguardandoEnvio === 1 ? 'coleta aguarda' : 'coletas aguardam'} envio.`}</p>
        <button type="button" className="botao botao--primario" onClick={sincronizar} disabled={!online || aguardandoEnvio === 0}>
          <Icone nome="atualizar" tamanho={18} /> Sincronizar agora
        </button>
        {!online && <p className="aviso aviso--erro">Conecte-se à internet para sincronizar.</p>}
      </section>
    </div>
  )
}
