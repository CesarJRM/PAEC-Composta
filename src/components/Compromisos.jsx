import { useState } from 'react'

const ACCIONES = [
  'Separar los residuos orgánicos de los demás',
  'Llevar mis restos de fruta y verdura a la composta del plantel',
  'No tirar plásticos ni aceites en la composta',
  'Invitar a un compañero o familiar a compostar',
  'Usar la composta para las áreas verdes del campus',
]

export default function Compromisos() {
  const [marcadas, setMarcadas] = useState([])
  const alternar = (a) =>
    setMarcadas(marcadas.includes(a) ? marcadas.filter((x) => x !== a) : [...marcadas, a])
  const pct = Math.round((marcadas.length / ACCIONES.length) * 100)

  return (
    <div>
      <ul className="compromisos">
        {ACCIONES.map((a) => (
          <li key={a}>
            <label>
              <input type="checkbox" checked={marcadas.includes(a)} onChange={() => alternar(a)} />
              {a}
            </label>
          </li>
        ))}
      </ul>
      <div className="barra" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
        <div style={{ width: `${pct}%` }} />
      </div>
      <p className="barra-texto">
        {pct === 100 ? '¡Compromiso completo! Tu campus lo agradece 🌎' : `${marcadas.length} de ${ACCIONES.length} compromisos`}
      </p>
    </div>
  )
}
