
import Main from "../Main/Main"
import "./Header.css"

const Header = () => {
  return (
    <header className="header">
      <na className="navbar__container">
        <p className="navbar__logo">JavierPinargote</p>
        <ul className="navbar__menu">
          <li><a href="#">Inicio</a></li>
          <li><a href="#">Sobre mi</a></li>
          <li><a href="#">Proyectos</a></li>
          <li><a href="#">Experticia</a></li>
          <li><a href="#">Contactos</a></li>
        </ul>
      </na>
      <Main/>
      
    </header>
  )
}

export default Header