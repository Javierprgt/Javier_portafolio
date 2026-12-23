// =====================================================================
//  AQUÍ EDITAS EL CONTENIDO DE TODA LA PÁGINA (textos, proyectos, datos)
//  Lo que dice "EDITAR" es contenido de ejemplo: cámbialo por el tuyo.
// =====================================================================

import web4 from "./assets/web4.webp"
import web5 from "./assets/web5.webp"
import web6 from "./assets/web6.webp"

export const persona = {
  nombre: "JavierPinargote",
  titulo: "Desarrollador frontend",
  github: "#",        // EDITAR: pon aquí el enlace a tu GitHub
  cv: "#",            // EDITAR: ej. "/hoja-de-vida.pdf" (guarda el PDF en la carpeta public/)
}

export const proyectos = [
  {
    id: 1,
    titulo: "Portafolio personal",          // EDITAR
    descripcion: "Página web hecha con React y Vite, con diseño adaptable a celular.",
    imagen: web4,
    enlace: "#",                            // EDITAR: enlace al proyecto o al repositorio
  },
  {
    id: 2,
    titulo: "Página de orientación vocacional", // EDITAR
    descripcion: "Sitio estático con HTML y CSS, publicado en Netlify.",
    imagen: web5,
    enlace: "#",
  },
  {
    id: 3,
    titulo: "Proyecto de clase",            // EDITAR
    descripcion: "Proyecto académico donde practiqué componentes y estilos.",
    imagen: web6,
    enlace: "#",
  },
]

export const habilidades = [
  { id: 1, nombre: "HTML" },
  { id: 2, nombre: "CSS" },
  { id: 3, nombre: "JavaScript" },
  { id: 4, nombre: "React" },
  { id: 5, nombre: "Java" },
  { id: 6, nombre: "SQL" },
]

export const contacto = {
  correo: "correo@ejemplo.com",             // EDITAR
  github: "#",                              // EDITAR
  linkedin: "#",                            // EDITAR
}
