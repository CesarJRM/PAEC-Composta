import { useState } from 'react'

const ITEMS = [
  { e: '🍌', n: 'Cáscara de plátano', ok: true, por: 'Es materia verde: aporta humedad y nutrientes.' },
  { e: '🥩', n: 'Carne y huesos', ok: false, por: 'Se pudren con mal olor y atraen plagas.' },
  { e: '🍂', n: 'Hojas secas', ok: true, por: 'Son materia café: dan estructura y aire.' },
  { e: '🧀', n: 'Queso y lácteos', ok: false, por: 'Generan olores fuertes y atraen fauna nociva.' },
  { e: '☕', n: 'Café molido usado', ok: true, por: 'Es materia verde rica en nitrógeno.' },
  { e: '🛍️', n: 'Bolsa de plástico', ok: false, por: 'El plástico no se descompone y contamina la composta.' },
  { e: '📦', n: 'Cartón sin plástico ni tinta', ok: true, por: 'Aporta carbono; conviene romperlo en trozos.' },
  { e: '🛢️', n: 'Aceite de cocina', ok: false, por: 'Las grasas tapan los poros y frenan la descomposición.' },
]

// Función para mezclar el arreglo de forma aleatoria (Fisher-Yates)
function mezclar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

export default function PuedoCompostar() {
  // Inicializamos el estado ejecutando la función mezclar una sola vez al montar
  const [items, setItems] = useState(() => mezclar(ITEMS))
  const [i, setI] = useState(0)
  const [resp, setResp] = useState(null) // null | true | false
  const [puntos, setPuntos] = useState(0)

  const terminado = i >= items.length
  const item = items[i]

  const responder = (sino) => {
    setResp(sino)
    if (sino === item.ok) setPuntos(puntos + 1)
  }

  const siguiente = () => {
    setI(i + 1)
    setResp(null)
  }

  const reiniciar = () => {
    setItems(mezclar(ITEMS)) // Vuelve a barajar los elementos para la nueva partida
    setI(0)
    setResp(null)
    setPuntos(0)
  }

  if (terminado) {
    return (
      <div className="juego">
        <p className="juego-emoji" aria-hidden="true">{puntos >= 7 ? '🏆' : '🌱'}</p>
        <p className="juego-titulo">¡Lograste {puntos} de {items.length}!</p>
        <p>{puntos >= 7 ? '¡Eres experto en composta!' : 'Repasa la lista de lo que no se puede compostar y vuelve a intentarlo.'}</p>
        <button type="button" className="enlace" onClick={reiniciar}>Jugar de nuevo</button>
      </div>
    )
  }

  return (
    <div className="juego">
      <p className="juego-cont">Pregunta {i + 1} de {items.length}</p>
      <p className="juego-emoji" aria-hidden="true">{item.e}</p>
      <p className="juego-titulo">{item.n}</p>
      {resp === null ? (
        <div className="juego-botones">
          <button type="button" className="si" onClick={() => responder(true)}>✓ Sí se composta</button>
          <button type="button" className="no" onClick={() => responder(false)}>✕ No se composta</button>
        </div>
      ) : (
        <>
          <p className={resp === item.ok ? 'acierto' : 'error'}>
            {resp === item.ok ? '¡Correcto!' : 'Casi.'} {item.ok ? 'Sí se composta.' : 'No se composta.'} {item.por}
          </p>
          <button type="button" className="enlace" onClick={siguiente}>
            {i + 1 === items.length ? 'Ver resultado' : 'Siguiente →'}
          </button>
        </>
      )}
    </div>
  )
}
