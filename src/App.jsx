import { useRota } from './lib/router.jsx'
import { LayoutDesktop } from './components/Layouts.jsx'
import InicioDesktop from './Pages/Inicio/InicioDesktop.jsx'
import Amostras from './Pages/Amostras/Amostras.jsx'
import DetalhesAmostra from './Pages/Amostras/DetalhesAmostra.jsx'
import NovaColeta from './Pages/NovaColeta/NovaColeta.jsx'
import Historico from './Pages/Historico/Historico.jsx'
import Perfil from './Pages/Perfil/Perfil.jsx'
import PaginaPontos from './Pages/Mapa/PaginaPontos.jsx'
import DetalhesPonto from './Pages/Mapa/DetalhesPonto.jsx'
import CadastroPonto from './Pages/Mapa/CadastroPonto.jsx'
import Relatorios from './Pages/Outros/Relatorios.jsx'
import Sobre from './Pages/Outros/Sobre.jsx'
import { Vazio } from './components/Elementos.jsx'
import { Link } from './lib/router.jsx'

function resolver(path, query) {
  const seg = path.split('/').filter(Boolean)
  const [a, b] = seg
  if (seg.length === 0) return { titulo: 'Início', el: <InicioDesktop /> }
  if (a === 'amostras' && !b) return { titulo: 'Amostras', el: <Amostras query={query} /> }
  if (a === 'amostras' && b) return { titulo: 'Amostras', el: <DetalhesAmostra key={b} codigo={decodeURIComponent(b)} /> }
  if (a === 'nova-coleta') return { titulo: 'Nova coleta', el: <NovaColeta query={query} /> }
  if (a === 'em-analise') return { titulo: 'Em análise', el: <Amostras titulo="Em análise" subtitulo="Aguardando resultado do laboratório" etapasFixas={['analise']} /> }
  if (a === 'resultados') return { titulo: 'Resultados', el: <Amostras titulo="Resultados" subtitulo="Resultados disponíveis" etapasFixas={['resultado']} /> }
  if (a === 'historico') return { titulo: 'Histórico', el: <Historico /> }
  if (a === 'pontos' && b === 'novo') return { titulo: 'Pontos de coleta', el: <CadastroPonto /> }
  if (a === 'pontos' && b) return { titulo: 'Pontos de coleta', el: <DetalhesPonto key={b} codigo={decodeURIComponent(b)} /> }
  if (a === 'pontos') return { titulo: 'Pontos de coleta', el: <PaginaPontos /> }
  if (a === 'relatorios') return { titulo: 'Relatórios', el: <Relatorios /> }
  if (a === 'perfil') return { titulo: 'Perfil', el: <Perfil /> }
  if (a === 'sobre') return { titulo: 'Sobre o AquaRoutes', el: <Sobre /> }
  return {
    titulo: 'Página não encontrada',
    el: (
      <div className="pagina">
        <Vazio titulo="Página não encontrada" texto="O endereço não existe no AquaRoutes.">
          <Link to="/" className="botao botao--primario">Ir para o início</Link>
        </Vazio>
      </div>
    ),
  }
}

export default function App() {
  const { path, query } = useRota()
  const { titulo, el } = resolver(path, query)
  return (
    <LayoutDesktop path={path} titulo={titulo}>
      {el}
    </LayoutDesktop>
  )
}
