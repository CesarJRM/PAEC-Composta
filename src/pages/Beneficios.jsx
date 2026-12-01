import { useState } from 'react'
import Compromisos from '../components/Compromisos'

const BENEFICIOS = [
  ['🪴', 'Para el suelo', 'Aporta materia orgánica y nutrientes, mejora la estructura de la tierra y ayuda a retener la humedad.'],
  ['🗑️', 'Para la basura', 'Los restos orgánicos son una parte importante de lo que tiramos. Al compostarlos, llegan menos residuos al relleno sanitario.'],
  ['🌬️', 'Para el aire', 'Un residuo orgánico enterrado en un relleno produce metano, un gas de efecto invernadero. Compostar con aire reduce esas emisiones.'],
  ['🌿', 'Para las plantas', 'Sustituye fertilizantes químicos por un abono natural, económico y seguro para jardines y huertos.'],
  ['🏫', 'Para el plantel', 'Convierte los residuos del campus en un recurso y fomenta hábitos de cuidado ambiental en la comunidad escolar.'],
]

export default function Beneficios() {
  const [kg, setKg] = useState(5)
  const anual = kg * 52

  return (
    <>
      <section className="tarjeta crema">
        <h3 className="cinta">¿Por qué compostar?</h3>
        <div className="beneficios">
          {BENEFICIOS.map(([e, t, d]) => (
            <article key={t}>
              <span aria-hidden="true">{e}</span>
              <h4>{t}</h4>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="tarjeta crema">
        <h3 className="cinta">Calcula tu impacto</h3>
        <p>¿Cuántos kilos de residuos orgánicos genera tu casa o salón por semana?</p>
        <label className="deslizador">
          <input type="range" min="1" max="30" value={kg} onChange={(e) => setKg(Number(e.target.value))} />
          <strong>{kg} kg por semana</strong>
        </label>
        <p className="resultado">
          En un año podrías evitar que <strong>{anual} kg</strong> de residuos orgánicos
          lleguen a la basura, es decir, unas <strong>{Math.round(anual / 10)}</strong> bolsas de 10 kg.
        </p>
      </section>

      <section className="tarjeta rosa">
        <h3 className="cinta roja">Mi compromiso con el campus</h3>
        <p>Marca lo que te comprometes a hacer:</p>
        <Compromisos />
      </section>
    </>
  )
}
