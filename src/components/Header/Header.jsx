import Main from "../Main/Main"
import { persona } from "../../data"
import "./Header.css"

const Header = () => {
  return (
    <header className="header" id="inicio">
      <nav className="navbar__container" aria-label="Navegación principal">
        <p className="navbar__logo">{persona.nombre}</p>
        <ul className="navbar__menu">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#sobre-mi">Sobre mi</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#experticia">Experticia</a></li>
          <li><a href="#contactos">Contactos</a></li>
        </ul>
      </nav>
      <Main/>
    </header>
  )
}

export default Header
