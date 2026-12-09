import About from "./components/About/About"
import Contactos from "./components/Contactos/Contactos"
import Header from "./components/Header/Header"
import Proyectos from "./components/Proyectos/Proyectos"

const App = () => {
  return (
    <>
      <Header/>
      <About/>
      <Proyectos/>
      <Contactos/>
    </>
  )
}

export default App