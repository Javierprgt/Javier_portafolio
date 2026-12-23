import "./About.css"
import { persona } from "../../data"
import girl from "../../assets/girl.svg"

const About = () => {
    return (
        <section className="about" id="sobre-mi">
            <div className="about__content">
                <h2 className="about__title">Acerca de mi</h2>
                <p className="about__paragraph">Soy desarrollador</p>
                <p className="about__paragraph">Aprendizaje continuo</p>
                <a href={persona.github} className="btn btn__light" target="_blank" rel="noopener noreferrer">Ver mi GITHUB</a>
            </div>
            <figure className="about__figure">
                <img src={girl} alt="Ilustración de una persona desarrolladora" />
            </figure>
        </section>
    ) 
}

export default About