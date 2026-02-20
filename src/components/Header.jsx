function Header({ setPagina }) {
  return (
    <header className="header">
      <div className="logo">GYM Rufito</div>
      <nav className="nav">
        <button onClick={() => setPagina("home")}>Inicio</button>
        <button onClick={() => setPagina("gestion")}>Gestión</button>
        <button onClick={() => setPagina("planes")}>Planes</button>
        <button onClick={() => setPagina("contacto")}>Contacto</button>
      </nav>
    </header>
  );
}

export default Header;