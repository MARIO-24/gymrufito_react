import { useEffect, useState } from "react";
import { getClientes, eliminarCliente } from "../services/api";
import ClienteForm from "./ClienteForm";

function ClienteList() {
  const [clientes, setClientes] = useState([]);
  const [editarCliente, setEditarCliente] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [filtro, setFiltro] = useState("");

  const [clienteAEliminar, setClienteAEliminar] = useState(null);

  // 🔥 PAGINACIÓN
  const [paginaActual, setPaginaActual] = useState(1);
  const [clientesPorPagina, setClientesPorPagina] = useState(5);

  const cargarClientes = async () => {
    const data = await getClientes();
    setClientes(data);
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  const handleDeleteClick = (cliente) => {
    setClienteAEliminar(cliente);
  };

  const confirmarEliminacion = async () => {
    if (!clienteAEliminar) return;

    await eliminarCliente(clienteAEliminar.id_cliente);
    setClienteAEliminar(null);
    cargarClientes();
  };

  const handleEditar = (cliente) => {
    setEditarCliente(cliente);
    setMostrarFormulario(true);
  };

  const handleCrear = () => {
    setEditarCliente(null);
    setMostrarFormulario(true);
  };

  const clientesFiltrados = clientes.filter(
    (c) =>
      c.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
      c.apellidos.toLowerCase().includes(filtro.toLowerCase())
  );

  // 🔥 LÓGICA PAGINACIÓN
  const indiceUltimo = paginaActual * clientesPorPagina;
  const indicePrimero = indiceUltimo - clientesPorPagina;
  const clientesActuales = clientesFiltrados.slice(
    indicePrimero,
    indiceUltimo
  );

  const totalPaginas = Math.ceil(
    clientesFiltrados.length / clientesPorPagina
  );

  const cambiarPagina = (numero) => {
    setPaginaActual(numero);
  };

  return (
    <div className="clientes-container">
      <h2>Clientes</h2>

      <button className="crear-btn" onClick={handleCrear}>
        Crear Cliente
      </button>

      <div className="search-wrapper">
        <label>Buscar cliente:</label>
        <input
          type="text"
          placeholder="Nombre o Apellidos..."
          value={filtro}
          onChange={(e) => {
            setFiltro(e.target.value);
            setPaginaActual(1); // reset página al buscar
          }}
        />
      </div>

      {/* SELECTOR FILAS POR PÁGINA */}
      <div style={{ margin: "1rem 0" }}>
        <label>Mostrar </label>
        <select
          value={clientesPorPagina}
          onChange={(e) => {
            setClientesPorPagina(Number(e.target.value));
            setPaginaActual(1);
          }}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
        <label> clientes por página</label>
      </div>

      {/* TABLA */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellidos</th>
            <th>Fecha Nac.</th>
            <th>Plan</th>
            <th>Activo</th>
            <th>Teléfono</th>
            <th>Correo</th>
            <th>Dirección</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clientesActuales.map((c) => (
            <tr key={c.id_cliente}>
              <td>{c.id_cliente}</td>
              <td>{c.nombre}</td>
              <td>{c.apellidos}</td>
              <td>{c.fecha_nacimiento}</td>
              <td>{c.plan_contratado}</td>
              <td>{c.activo ? "Sí" : "No"}</td>
              <td>{c.telefono}</td>
              <td>{c.correo}</td>
              <td>{c.direccion}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEditar(c)}>
                  Editar
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteClick(c)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINACIÓN */}
      <div className="pagination">
        <button
          disabled={paginaActual === 1}
          onClick={() => cambiarPagina(paginaActual - 1)}
        >
          ◀ Anterior
        </button>

        <span>
          Página {paginaActual} de {totalPaginas || 1}
        </span>

        <button
          disabled={paginaActual === totalPaginas || totalPaginas === 0}
          onClick={() => cambiarPagina(paginaActual + 1)}
        >
          Siguiente ▶
        </button>
      </div>

      {/* MODAL ELIMINACIÓN */}
      {clienteAEliminar && (
        <div
          className="modal-overlay"
          onClick={() => setClienteAEliminar(null)}
        >
          <div
            className="modal-content confirm-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Confirmar Eliminación</h3>
            <p>
              ¿Seguro que quieres eliminar a{" "}
              <strong>
                {clienteAEliminar.nombre} {clienteAEliminar.apellidos}
              </strong>
              ?
            </p>

            <div className="confirm-buttons">
              <button
                className="cancel-btn"
                onClick={() => setClienteAEliminar(null)}
              >
                Cancelar
              </button>
              <button
                className="delete-btn confirm-delete"
                onClick={confirmarEliminacion}
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL FORMULARIO */}
      {mostrarFormulario && (
        <ClienteForm
          clienteEditar={editarCliente}
          setMostrarFormulario={setMostrarFormulario}
          onClienteCreado={cargarClientes}
        />
      )}
    </div>
  );
}

export default ClienteList;