import "./Main.css"
import { persona } from "../../data"

const Main = () => {
    return (
    <section className="principal">
        <h1 className="principal__title">Bienvenido</h1>
        <p className="principal__description">{persona.titulo}</p>
        <a href={persona.cv} className="btn btn__light">Hoja de vida</a>
    </section>
    )
}

export default Main
