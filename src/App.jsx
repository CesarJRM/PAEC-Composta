import { useEffect, useState } from 'react'
import {Routes, Route} from 'react-router'
import { PAGINAS } from './data/paginas'
import Encabezado from './components/Encabezado'
import Menu from './components/Menu'
import Pie from './components/Pie'
import Home from './pages/Home'
import Definicion from './pages/definicion'
import ComoSeElabora from './pages/ComoSeElabora'
import Beneficios from './pages/Beneficios'
import './App.css'
import './pages/paginas.css'


// Cada id de data/paginas.js apunta a su componente
const VISTAS = {
  inicio: Home,
  definicion: Definicion,
  elaboracion: ComoSeElabora,
  beneficios: Beneficios,
}

const paginaDesdeHash = () => {
  const id = window.location.hash.replace('#', '')
  return VISTAS[id] ? id : 'inicio'
}

function App() {
  const [pagina, setPagina] = useState(paginaDesdeHash)

  // Botón "atrás" del navegador y recarga mantienen la página
  useEffect(() => {
    const alCambiarHash = () => setPagina(paginaDesdeHash())
    window.addEventListener('hashchange', alCambiarHash)
    return () => window.removeEventListener('hashchange', alCambiarHash)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pagina])

  const irA = (id) => {
    window.location.hash = id
    setPagina(id)
  }

  const Vista = VISTAS[pagina]
  const actual = PAGINAS.find((p) => p.id === pagina)

  return (
    <div className="app">
      <Encabezado titulo={actual.nombre} />
      <div className="cuerpo">
        <Menu paginas={PAGINAS} actual={pagina} irA={irA} />
        <main className="principal">
          <Vista irA={irA} />
          <Pie />
        </main>
      </div>
    </div>
  )
}

export default App
