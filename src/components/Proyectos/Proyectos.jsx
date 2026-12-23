import "./Proyectos.css"
import { proyectos } from "../../data"

const Proyectos = () => {
  return (
    <section className="proyectos" id="proyectos">
      <h2 className="proyectos__title">Proyectos</h2>

      <div className="proyectos__grid">
        {proyectos.map((proyecto) => (
          <article className="tarjeta" key={proyecto.id}>
            <img
              src={proyecto.imagen}
              alt={`Captura del proyecto ${proyecto.titulo}`}
              className="tarjeta__imagen"
              loading="lazy"
            />
            <div className="tarjeta__cuerpo">
              <h3 className="tarjeta__titulo">{proyecto.titulo}</h3>
              <p className="tarjeta__texto">{proyecto.descripcion}</p>
              <a
                href={proyecto.enlace}
                className="btn btn__light tarjeta__boton"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver el proyecto ${proyecto.titulo}`}
              >
                Ver proyecto
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Proyectos
