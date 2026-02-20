import { useState } from "react";
import ClienteList from "../components/ClienteList";

function Clientes() {
  const [filtro, setFiltro] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  return (
    <div>
      <h1>Gestión de Clientes</h1>
      <ClienteList
        filtro={filtro}
        setFiltro={setFiltro}
        mostrarFormulario={mostrarFormulario}
        setMostrarFormulario={setMostrarFormulario}
      />
    </div>
  );
}

export default Clientes;