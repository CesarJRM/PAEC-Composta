export default function Encabezado({ titulo }) {
  return (
    <header className="encabezado">
      <span className="rama" aria-hidden="true">🍃</span>
      <h1>{titulo}</h1>
      <span className="sello">Campus Verde · PAEC 2026</span>
    </header>
  )
}
