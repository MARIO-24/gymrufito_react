import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Gestion from "./pages/Gestion";
import Planes from "./pages/Planes";
import Contacto from "./pages/Contacto";

function App() {
  const [pagina, setPagina] = useState("home"); // Controla qué página mostrar

  const renderPagina = () => {
    switch (pagina) {
      case "home":
        return <Home setPagina={setPagina} />;
      case "gestion":
        return <Gestion setPagina={setPagina} />;
      case "planes":
        return <Planes setPagina={setPagina} />;
      case "contacto":
        return <Contacto setPagina={setPagina} />;
      default:
        return <Home setPagina={setPagina} />;
    }
  };

  return (
    <div className="app-container">
      <Header setPagina={setPagina} />
      <main style={{ flex: 1, padding: "1rem" }}>
        {renderPagina()}
      </main>
      <Footer />
    </div>
  );
}

export default App;