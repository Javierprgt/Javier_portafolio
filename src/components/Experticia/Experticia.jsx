import "./Experticia.css"
import { habilidades } from "../../data"
import pc from "../../assets/pc.svg"

const Experticia = () => {
  return (
    <section className="experticia" id="experticia">
      <figure className="experticia__figure">
        <img src={pc} alt="Ilustración de una computadora" />
      </figure>

      <div className="experticia__content">
        <h2 className="experticia__title">Experticia</h2>
        <p className="experticia__paragraph">Tecnologías con las que trabajo:</p>
        <ul className="experticia__lista">
          {habilidades.map((habilidad) => (
            <li className="experticia__item" key={habilidad.id}>
              {habilidad.nombre}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Experticia
