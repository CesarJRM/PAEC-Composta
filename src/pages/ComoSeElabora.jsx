import { useState } from 'react'
import PuedoCompostar from '../components/PuedoCompostar'

const TECNICAS = [
  {
    id: 'pila', icono: '⛰️', nombre: 'En pila',
    texto: 'Se amontonan los residuos directamente sobre el suelo, alternando capas de materia verde y materia café.',
    ideal: 'Patios y áreas verdes con espacio libre.',
    ojo: 'Hay que voltearla seguido para que le entre aire.',
  },
  {
    id: 'bin', icono: '🪵', nombre: 'En cajones o bins',
    texto: 'Se usa un cajón de madera o un contenedor con ventilación que mantiene ordenados los residuos y conserva la humedad.',
    ideal: 'Escuelas y casas con poco espacio.',
    ojo: 'Necesita agujeros o ranuras para que circule el aire.',
  },
  {
    id: 'lombrices', icono: '🪱', nombre: 'Con lombrices',
    texto: 'La lombricomposta usa lombrices rojas que comen los restos de comida y los convierten en humus.',
    ideal: 'Restos de cocina en espacios pequeños.',
    ojo: 'Las lombrices necesitan sombra, humedad y no toleran los cítricos en exceso.',
  },
]

const PASOS = [
  ['Elige el lugar', 'Busca un espacio con sombra parcial y buen drenaje, o un recipiente con ventilación.'],
  ['Pon una base de aire', 'Coloca ramas pequeñas o paja en el fondo para que circule el aire.'],
  ['Alterna capas', 'Agrega materia verde (frutas, verduras, café) y materia café (hojas secas, cartón). Procura poner más secos que verdes.'],
  ['Humedece', 'La mezcla debe sentirse como una esponja exprimida: húmeda, pero sin escurrir.'],
  ['Voltea', 'Revuelve cada una o dos semanas con la pala para darle oxígeno a los microorganismos.'],
  ['Espera y cosecha', 'En unos meses, según la técnica y el clima, estará lista: oscura, suelta y con olor a tierra mojada.'],
]

const PROBLEMAS = [
  ['Huele mal', 'Suele ser exceso de humedad o de materia verde. Agrega hojas secas o cartón y voltea la mezcla.'],
  ['Está muy seca y no avanza', 'Riégala poco a poco hasta que quede como esponja exprimida y revuélvela.'],
  ['Aparecen moscas', 'Cubre los restos frescos con una capa de material seco y evita carne y lácteos.'],
]

export default function ComoSeElabora() {
  const [activa, setActiva] = useState('pila')
  const t = TECNICAS.find((x) => x.id === activa)

  return (
    <>
      <section className="tarjeta crema">
        <h3 className="cinta">Técnicas de compostaje</h3>
        <p>Elige una técnica para ver cómo funciona:</p>
        <div className="pestanas" role="tablist">
          {TECNICAS.map((x) => (
            <button
              key={x.id} type="button" role="tab" aria-selected={x.id === activa}
              className={x.id === activa ? 'activa' : ''} onClick={() => setActiva(x.id)}
            >
              <span aria-hidden="true">{x.icono}</span>{x.nombre}
            </button>
          ))}
        </div>
        <div className="panel" role="tabpanel">
          <p>{t.texto}</p>
          <p><strong>Ideal para:</strong> {t.ideal}</p>
          <p><strong>Ojo:</strong> {t.ojo}</p>
        </div>
      </section>

      <section className="tarjeta crema">
        <h3 className="cinta">Paso a paso</h3>
        <ol className="pasos">
          {PASOS.map(([titulo, texto]) => (
            <li key={titulo}><strong>{titulo}.</strong> {texto}</li>
          ))}
        </ol>
      </section>

      <section className="tarjeta crema">
        <h3 className="cinta">¿Algo salió mal?</h3>
        {PROBLEMAS.map(([q, a]) => (
          <details key={q} className="duda">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="tarjeta rosa">
        <h3 className="cinta roja">¿Puedo compostarlo?</h3>
        <PuedoCompostar />
      </section>
    </>
  )
}
