import { useEffect, useState } from 'react'
import Icone from './Icones'
import Marca from './Marca'
import { Link, useOnline } from '../lib/router.jsx'
import { useDados } from '../context/DadosContext.jsx'
import { hora } from '../lib/format'

const GRUPOS = [
  {
    itens: [
      { to: '/', rotulo: 'Início', icone: 'casa' },
      { to: '/nova-coleta', rotulo: 'Nova coleta', icone: 'maisQuadro' },
    ],
  },
  {
    titulo: 'Amostras',
    itens: [
      { to: '/amostras', rotulo: 'Todas', icone: 'frasco' },
      { to: '/em-analise', rotulo: 'Em análise', icone: 'microscopio' },
      { to: '/resultados', rotulo: 'Resultados', icone: 'grafico' },
      { to: '/historico', rotulo: 'Histórico', icone: 'historico' },
    ],
  },
  {
    titulo: 'Campo',
    itens: [
      { to: '/pontos', rotulo: 'Pontos de coleta', icone: 'pino' },
      { to: '/relatorios', rotulo: 'Relatórios', icone: 'arquivo' },
    ],
  },
]

const ativo = (to, path) => (to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`))
const ehTela = () => window.matchMedia('(max-width: 860px)').matches
const CHAVE = 'aquaroutes:menu-aberto'

function menuInicial() {
  if (ehTela()) return false
  try {
    return localStorage.getItem(CHAVE) !== '0'
  } catch {
    return true
  }
}

export function LayoutDesktop({ path, titulo, children }) {
  const online = useOnline()
  const { ultimaSync, usuario } = useDados()
  const [aberto, setAberto] = useState(menuInicial)

  // Em telas pequenas o menu é uma gaveta: fecha ao trocar de página.
  useEffect(() => {
    if (ehTela()) setAberto(false)
  }, [path])

  useEffect(() => {
    if (!ehTela()) {
      try {
        localStorage.setItem(CHAVE, aberto ? '1' : '0')
      } catch {
        /* ignora */
      }
    }
  }, [aberto])

  useEffect(() => {
    const aoTecla = (e) => e.key === 'Escape' && ehTela() && setAberto(false)
    window.addEventListener('keydown', aoTecla)
    return () => window.removeEventListener('keydown', aoTecla)
  }, [])

  return (
    <div className={`desk ${aberto ? 'desk--aberta' : ''}`}>
      <aside id="menu-lateral" className="desk__lateral" aria-label="Menu" inert={!aberto}>
        <div className="desk__lateral-topo">
          <Link to="/" className="desk__marca" aria-label="AquaRoutes, ir para o início">
            <Marca tamanho={40} />
            <strong>AquaRoutes</strong>
          </Link>
          <button type="button" className="desk__fechar" aria-label="Fechar menu" onClick={() => setAberto(false)}>
            <Icone nome="fechar" tamanho={22} />
          </button>
        </div>
        <nav aria-label="Principal">
          {GRUPOS.map((g, n) => (
            <div className="desk__grupo" key={n}>
              {g.titulo && <p>{g.titulo}</p>}
              {g.itens.map((i) => (
                <Link key={i.to} to={i.to} className={`desk__item ${ativo(i.to, path) ? 'is-ativo' : ''}`} aria-current={ativo(i.to, path) ? 'page' : undefined}>
                  <Icone nome={i.icone} tamanho={20} />
                  <span>{i.rotulo}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="desk__rodape">
          <Link to="/perfil" className={`desk__item ${path === '/perfil' ? 'is-ativo' : ''}`}>
            <Icone nome="usuario" tamanho={20} />
            <span>{usuario.nome}</span>
          </Link>
          <Link to="/sobre" className={`desk__item ${path === '/sobre' ? 'is-ativo' : ''}`}>
            <Icone nome="info" tamanho={20} />
            <span>Sobre o AquaRoutes</span>
          </Link>
        </div>
      </aside>
      <div className="desk__fundo" onClick={() => setAberto(false)} aria-hidden="true" />

      <div className="desk__corpo">
        <header className="desk__topo">
          <button type="button" className="desk__menu" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={aberto} aria-controls="menu-lateral" onClick={() => setAberto((a) => !a)}>
            <Icone nome="menu" tamanho={22} />
          </button>
          <span className="desk__titulo">{titulo}</span>
          <span className={`conexao ${online ? '' : 'is-off'}`}>
            <i aria-hidden="true" />
            {online ? 'Online' : 'Offline'}
          </span>
          <span className="desk__sync">Última sincronização às {hora(ultimaSync ?? new Date().toISOString())}</span>
        </header>
        <main className="desk__conteudo">{children}</main>
      </div>
    </div>
  )
}
