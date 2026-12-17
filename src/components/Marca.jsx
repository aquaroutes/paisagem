import logo from '../assets/logo.png'

export default function Marca({ tamanho = 56, comNome = false, subtitulo }) {
  return (
    <div className="marca">
      <span className="marca__ficha" style={{ width: tamanho, height: tamanho }}>
        <img src={logo} alt="" />
      </span>
      {comNome && (
        <span className="marca__texto">
          <strong>AquaRoutes</strong>
          {subtitulo && <small>{subtitulo}</small>}
        </span>
      )}
    </div>
  )
}
