import "./Main.css"

const Main = () => {
    const nombre = "Javier"
    return (
    <main className="hero" id="inicio">
      <div className="hero__contenido">
        <p className="hero__etiqueta">Portafolio personal</p>

        <h1 className="hero__titulo">
          Hola, soy
          <br />
          <span className="hero__nombre">{nombre}.</span>
        </h1>

        <p className="hero__texto">
          Te doy la bienvenida a mi portafolio. Aquí reúno mis proyectos y
          comparto un poco sobre mí.
        </p>

        <a href="#" className="hero__boton">
          Ver hoja de vida
          <span className="hero__flecha" aria-hidden="true">↗</span>
        </a>
      </div>

      <a href="#proyectos" className="hero__explora">
        <span aria-hidden="true">↓</span> Explora el portafolio
      </a>
    </main>
    )
}

export default Main