import { useState } from 'react'
import './App.css'

const PAGINAS = [
  { id: 'p1', icono: '🌱', nombre: 'Tipos de composta' },
  { id: 'p2', icono: '🪱', nombre: 'Técnicas' },
  { id: 'p3', icono: '🌍', nombre: 'Beneficios' },
]

const NECESITA = [
  'Recipiente o espacio con ventilación',
  'Residuos verdes: frutas, verduras, café y pasto',
  'Residuos secos: hojas, ramas y cartón sin plástico',
  'Agua y aire',
  'Una pala o herramienta',
]

const NO_COMPOSTAR = [
  ['🥩', 'Carne, pescado y huesos'],
  ['🧀', 'Lácteos'],
  ['🛢️', 'Aceites y grasas'],
  ['🐾', 'Excremento de mascotas'],
  ['🥤', 'Plásticos, vidrio y metales'],
]

const BENEFICIOS = [
  ['🪴', 'Aporta materia orgánica al suelo'],
  ['🗑️', 'Reduce la basura'],
  ['💧', 'Conserva la humedad'],
  ['🌿', 'Favorece el crecimiento de las plantas'],
]

function Inicio({ irA }) {
  return (
    <>
      <section className="rotulo">
        <p className="rotulo-sup">Campus Verde · Proyecto PAEC 2026</p>
        <h2>La Composta</h2>
        <p className="lema">¡Transforma tus residuos en vida!</p>
      </section>

      <div className="rejilla">
        <article className="tarjeta crema">
          <h3 className="cinta">¿Qué es la composta?</h3>
          <p>
            Es un proceso natural en el que los residuos orgánicos se
            descomponen con ayuda de microorganismos, como bacterias y hongos,
            para convertirse en un abono rico en nutrientes.
          </p>
          <div className="ciclo" aria-hidden="true">
            <span>🍎</span><i>→</i><span>🦠</span><i>→</i><span>🌱</span>
          </div>
        </article>

        <article className="tarjeta crema">
          <h3 className="cinta">¿Qué se necesita?</h3>
          <ul className="palomas">
            {NECESITA.map((t) => (
              <li key={t}><b>✓</b>{t}</li>
            ))}
          </ul>
        </article>

        <article className="tarjeta rosa">
          <h3 className="cinta roja">¿Qué no se puede compostar?</h3>
          <ul className="palomas">
            {NO_COMPOSTAR.map(([e, t]) => (
              <li key={t}><b className="x">✕</b>{e} {t}</li>
            ))}
          </ul>
        </article>

        <article className="tarjeta crema">
          <h3 className="cinta">Beneficios</h3>
          <ul className="palomas">
            {BENEFICIOS.map(([e, t]) => (
              <li key={t}><b>{e}</b>{t}</li>
            ))}
          </ul>
        </article>
      </div>

      <section className="explora">
        <h3 className="cinta">Explora el proyecto</h3>
        <div className="atajos">
          {PAGINAS.map((p) => (
            <button key={p.id} onClick={() => irA(p.id)}>
              <span>{p.icono}</span>{p.nombre}
            </button>
          ))}
        </div>
      </section>
    </>
  )
}

function App() {
  const [pagina, setPagina] = useState('inicio')
  const actual = PAGINAS.find((p) => p.id === pagina)

  return (
    <div className="app">
      <header className="encabezado">
        <div className="rama" aria-hidden="true">🍃</div>
        <h1>{actual ? actual.nombre : 'Inicio'}</h1>
      </header>

      <div className="cuerpo">
        <nav className="menu" aria-label="Páginas">
          <button
            className={pagina === 'inicio' ? 'activo' : ''}
            onClick={() => setPagina('inicio')}
          >
            <span>🏡</span>Inicio
          </button>
          {PAGINAS.map((p) => (
            <button
              key={p.id}
              className={pagina === p.id ? 'activo' : ''}
              onClick={() => setPagina(p.id)}
            >
              <span>{p.icono}</span>{p.nombre}
            </button>
          ))}
        </nav>

        <main className="principal">
          {pagina === 'inicio' ? (
            <Inicio irA={setPagina} />
          ) : (
            <section className="tarjeta crema vacia">
              <h3 className="cinta">{actual.nombre}</h3>
              <p>Aquí irá el contenido de esta página. 🚧</p>
            </section>
          )}
          <footer className="pie">
            Cuida el planeta con composta 🌎 · Alumno: Juan Ivan Arriaga Romero
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
