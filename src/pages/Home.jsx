import { PAGINAS } from '../data/paginas'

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

export default function Home({ irA }) {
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
          <button type="button" className="enlace" onClick={() => irA('definicion')}>
            Leer más →
          </button>
        </article>

        <article className="tarjeta crema">
          <h3 className="cinta">¿Qué se necesita?</h3>
          <ul className="palomas">
            {NECESITA.map((t) => (
              <li key={t}><b>✓</b>{t}</li>
            ))}
          </ul>
          <button type="button" className="enlace" onClick={() => irA('elaboracion')}>
            Ver cómo se elabora →
          </button>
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
          <button type="button" className="enlace" onClick={() => irA('beneficios')}>
            Ver todos →
          </button>
        </article>
      </div>

      <section className="explora">
        <h3 className="cinta">Explora el proyecto</h3>
        <div className="atajos">
          {PAGINAS.filter((p) => p.id !== 'inicio').map((p) => (
            <button key={p.id} type="button" onClick={() => irA(p.id)}>
              <span aria-hidden="true">{p.icono}</span>
              {p.nombre}
              <small>{p.resumen}</small>
            </button>
          ))}
        </div>
      </section>
    </>
  )
}
