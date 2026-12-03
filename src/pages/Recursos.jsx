function Recursos() {
  return (
    <section className="pagina">
      <h2>📚 Recursos</h2>
      <p>Estás en la página de <strong>Recursos</strong>.</p>
      <p>Aquí se mostrarán los recursos de estudio: guías, videos y documentación.</p>
      <ul>
        {/* Los enlaces externos salen de la app, por eso usamos <a> y no <Link>. */}
        <li><a href="https://react.dev/learn" target="_blank" rel="noopener noreferrer">Documentación de React</a></li>
        <li><a href="https://reactrouter.com/start/library/installation" target="_blank" rel="noopener noreferrer">Documentación de React Router</a></li>
        <li><a href="https://developer.mozilla.org/es/docs/Web/JavaScript" target="_blank" rel="noopener noreferrer">Documentación de JavaScript en MDN</a></li>
      </ul>
    </section>
  )
}

export default Recursos