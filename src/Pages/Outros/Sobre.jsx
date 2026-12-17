import Marca from '../../components/Marca.jsx'

export default function Sobre() {
  return (
    <div className="pagina pagina--estreita">
      <div className="cartao sobre">
        <Marca tamanho={88} />
        <h1>AquaRoutes</h1>
        <p>Registro e rastreamento de amostras de água, da coleta em campo até o resultado do laboratório. Funciona mesmo sem internet: as coletas ficam pendentes e são enviadas na próxima sincronização.</p>
        <p className="mudo">Versão de demonstração com dados locais.</p>
      </div>
    </div>
  )
}
