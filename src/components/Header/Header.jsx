
import Main from "../Main/Main"
import "./Header.css"

const Header = () => {
  return (
    <header className="header">
      <nav className="navbar" aria-label="Navegación principal">
        <a href="#inicio" className="navbar__logo">
          Javier<span className="navbar__punto">.</span>
        </a>

        <ul className="navbar__menu">
          <li>
            <a href="#inicio" className="navbar__enlace navbar__enlace--activo" aria-current="page">
              Inicio
            </a>
          </li>
          <li>
            <a href="#proyectos" className="navbar__enlace">Proyectos</a>
          </li>
          <li>
            <a href="#sobre-mi" className="navbar__enlace">Sobre mí</a>
          </li>
          <li>
            <a href="#contacto" className="navbar__enlace">Contacto</a>
          </li>
        </ul>
      </nav>
      <Main/>
    </header>
  )
}

export default Header