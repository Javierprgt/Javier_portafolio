import "./Contactos.css"
import { contacto, persona } from "../../data"
import mail from "../../assets/mail.svg"

const Contactos = () => {
  return (
    <section className="contactos" id="contactos">
      <div className="contactos__content">
        <h2 className="contactos__title">Contactos</h2>
        <p className="contactos__paragraph">¿Trabajamos juntos? Escríbeme.</p>

        <ul className="contactos__lista">
          <li>
            <a href={`mailto:${contacto.correo}`} className="btn btn__light">Correo</a>
          </li>
          <li>
            <a href={contacto.github} className="btn btn__light" target="_blank" rel="noopener noreferrer">GitHub</a>
          </li>
          <li>
            <a href={contacto.linkedin} className="btn btn__light" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </li>
        </ul>
      </div>

      <figure className="contactos__figure">
        <img src={mail} alt="Ilustración de un correo electrónico" />
      </figure>

      <footer className="contactos__footer">
        <p>&copy; 2026 {persona.nombre}. Todos los derechos reservados.</p>
      </footer>
    </section>
  )
}

export default Contactos
