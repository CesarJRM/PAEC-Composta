export default function Menu({ paginas, actual, irA }) {
  return (
    <nav className="menu" aria-label="Páginas del sitio">
      {paginas.map((p) => (
        <button
          key={p.id}
          type="button"
          className={p.id === actual ? 'activo' : ''}
          aria-current={p.id === actual ? 'page' : undefined}
          onClick={() => irA(p.id)}
        >
          <span aria-hidden="true">{p.icono}</span>
          {p.nombre}
        </button>
      ))}
    </nav>
  )
}
