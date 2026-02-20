import { useState, useEffect } from "react";
import { crearCliente, actualizarCliente } from "../services/api";

function ClienteForm({ clienteEditar, onClienteCreado, setMostrarFormulario }) {
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [planContratado, setPlanContratado] = useState("Mensual");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [direccion, setDireccion] = useState("");
  const [activo, setActivo] = useState(true); // Solo se usa al editar

  useEffect(() => {
    if (clienteEditar) {
      setNombre(clienteEditar.nombre);
      setApellidos(clienteEditar.apellidos);
      setFechaNacimiento(clienteEditar.fecha_nacimiento);
      setPlanContratado(clienteEditar.plan_contratado);
      setTelefono(clienteEditar.telefono || "");
      setCorreo(clienteEditar.correo || "");
      setDireccion(clienteEditar.direccion || "");
      setActivo(clienteEditar.activo); // Mostrar estado actual al editar
    } else {
      setNombre("");
      setApellidos("");
      setFechaNacimiento("");
      setPlanContratado("Mensual");
      setTelefono("");
      setCorreo("");
      setDireccion("");
      setActivo(true);
    }
  }, [clienteEditar]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const clienteData = {
      nombre,
      apellidos,
      fecha_nacimiento: fechaNacimiento,
      plan_contratado: planContratado,
      telefono,
      correo,
      direccion,
    };

    try {
      if (clienteEditar) {
        // Solo se puede cambiar activo al editar
        clienteData.activo = activo;
        await actualizarCliente(clienteEditar.id_cliente, clienteData);
      } else {
        await crearCliente(clienteData);
      }
      // Cierra el popup automáticamente
      setMostrarFormulario(false);
      onClienteCreado(); // Recarga tabla o refresca lista
    } catch (error) {
      console.error("Error guardando cliente:", error);
    }
  };

  const handleCancelar = () => {
    setMostrarFormulario(false);
  };

  return (
    <div className="modal-overlay" onClick={handleCancelar}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>{clienteEditar ? "Editar Cliente" : "Crear Cliente"}</h3>
        <form onSubmit={handleSubmit} className="cliente-form">
          <label>Nombre:</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <label>Apellidos:</label>
          <input
            type="text"
            value={apellidos}
            onChange={(e) => setApellidos(e.target.value)}
            required
          />

          <label>Fecha de nacimiento:</label>
          <input
            type="date"
            value={fechaNacimiento}
            onChange={(e) => setFechaNacimiento(e.target.value)}
            required
          />

          <label>Plan contratado:</label>
          <select
            value={planContratado}
            onChange={(e) => setPlanContratado(e.target.value)}
          >
            <option value="Mensual">Mensual</option>
            <option value="Trimestral">Trimestral</option>
            <option value="Anual">Anual</option>
          </select>

          <label>Teléfono:</label>
          <input
            type="text"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />

          <label>Correo:</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />

          <label>Dirección:</label>
          <input
            type="text"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
          />

          {clienteEditar && (
            <>
              <label>Activo:</label>
              <div className="toggle-switch">
                <input
                  type="checkbox"
                  id="activoToggle"
                  checked={activo}
                  onChange={(e) => setActivo(e.target.checked)}
                />
                <label htmlFor="activoToggle" className="switch-label">
                  {activo ? "Activo" : "Inactivo"}
                </label>
              </div>
            </>
          )}

          <div className="form-buttons">
            <button type="submit" className="submit-btn">
              {clienteEditar ? "Actualizar" : "Crear"}
            </button>
            <button type="button" className="cancel-btn" onClick={handleCancelar}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ClienteForm;