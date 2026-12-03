import { Link } from 'react-router'

function NoEncontrada() {
  return (
    <section className="pagina pagina-error">
      <h2>404 · Página no encontrada</h2>
      <p>La dirección que escribiste no existe.</p>
      <Link to="/">⬅️ Volver al inicio</Link>
      <p><Link to="/recursos">📚 Ir a Recursos</Link></p>
    </section>
  )
}

export default NoEncontrada