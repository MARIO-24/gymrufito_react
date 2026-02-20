import React, { useEffect, useState } from "react";

function Planes() {
  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [planSeleccionado, setPlanSeleccionado] = useState(null);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  const planes = [
    {
      nombre: "Mensual",
      precio: "29,99€",
      color: "#1E3A8A",
      ventajas: [
        "Acceso completo al gimnasio",
        "Zona de peso libre",
        "Horario ilimitado",
        "Sin permanencia"
      ]
    },
    {
      nombre: "Trimestral",
      precio: "79,99€",
      color: "#047857",
      destacado: true,
      ventajas: [
        "Todo lo del plan Mensual",
        "Clases dirigidas incluidas",
        "Evaluación física inicial",
        "10% descuento en tienda"
      ]
    },
    {
      nombre: "Anual",
      precio: "249,99€",
      color: "#B91C1C",
      ventajas: [
        "Acceso VIP prioritario",
        "Entrenador personal mensual",
        "Clases premium ilimitadas",
        "Taquilla gratuita",
        "15% descuento en suplementos"
      ]
    },
  ];

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/clientes")
      .then(res => res.json())
      .then(data => setClientes(data));
  }, []);

  const stats = {
    mensual: clientes.filter(c => c.plan_contratado === "Mensual").length,
    trimestral: clientes.filter(c => c.plan_contratado === "Trimestral").length,
    anual: clientes.filter(c => c.plan_contratado === "Anual").length,
  };

  const abrirModal = (plan) => {
    setPlanSeleccionado(plan);
    setMostrarModal(true);
    setBusqueda("");
    setClienteSeleccionado(null);
  };

  const clientesFiltrados = clientes.filter(c =>
    `${c.nombre} ${c.apellidos}`
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

  const asignarPlan = () => {
    if (!clienteSeleccionado) return alert("Selecciona un cliente");

    if (clienteSeleccionado.plan_contratado === planSeleccionado) {
      return alert("Este cliente ya tiene ese plan contratado");
    }

    fetch(`http://127.0.0.1:8000/api/clientes/${clienteSeleccionado.id_cliente}/plan`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        plan_contratado: planSeleccionado,
      }),
    })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => {
        alert("Plan actualizado correctamente");
        setMostrarModal(false);

        return fetch("http://127.0.0.1:8000/api/clientes")
          .then(res => res.json())
          .then(data => setClientes(data));
      })
      .catch(() => alert("Error al actualizar el plan"));
  };

  return (
    <div style={{ padding: "3rem", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center", fontSize: "2.5rem" }}>
        Planes Disponibles
      </h2>

      {/* Estadísticas */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "3rem",
          margin: "2rem 0",
          fontSize: "1.3rem",
          fontWeight: "bold",
        }}
      >
        <div style={{ color: "#1E3A8A" }}>Mensual: {stats.mensual}</div>
        <div style={{ color: "#047857" }}>Trimestral: {stats.trimestral}</div>
        <div style={{ color: "#B91C1C" }}>Anual: {stats.anual}</div>
      </div>

      {/* Tarjetas */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "3rem",
          flexWrap: "nowrap",
          marginTop: "2rem",
        }}
      >
        {planes.map((plan, i) => (
          <div
            key={i}
            style={{
              width: "240px",
              height: "480px",
              padding: "2rem",
              borderRadius: "18px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: plan.destacado ? "scale(1.05)" : "scale(1)",
              transition: "all 0.3s ease",
              border: plan.destacado ? "2px solid #047857" : "1px solid #eee",
              backgroundColor: "white"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.08)"}
            onMouseLeave={e => e.currentTarget.style.transform = plan.destacado ? "scale(1.05)" : "scale(1)"}
          >
            <div>
              {plan.destacado && (
                <div
                  style={{
                    backgroundColor: "#047857",
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: "25px",
                    fontSize: "0.8rem",
                    marginBottom: "1rem",
                  }}
                >
                  Más Popular
                </div>
              )}

              <h3 style={{ color: plan.color, fontSize: "1.6rem" }}>
                {plan.nombre}
              </h3>

              <h1 style={{ fontSize: "2.4rem", margin: "1.5rem 0" }}>
                {plan.precio}
              </h1>

              {/* Ventajas */}
              <ul style={{
                listStyle: "none",
                padding: 0,
                textAlign: "left",
                fontSize: "0.9rem",
                lineHeight: "1.6"
              }}>
                {plan.ventajas.map((ventaja, index) => (
                  <li key={index} style={{ marginBottom: "0.5rem" }}>
                    ✅ {ventaja}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => abrirModal(plan.nombre)}
              style={{
                padding: "1rem",
                backgroundColor: plan.color,
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "bold",
              }}
            >
              Contratar
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {mostrarModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "2rem",
              borderRadius: "12px",
              width: "400px",
            }}
          >
            <h3>Asignar plan {planSeleccionado}</h3>

            <input
              type="text"
              placeholder="Buscar cliente..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem",
                marginTop: "1rem",
              }}
            />

            <div
              style={{
                maxHeight: "200px",
                overflowY: "auto",
                marginTop: "1rem",
              }}
            >
              {clientesFiltrados.map((c) => (
                <div
                  key={c.id_cliente}
                  onClick={() => setClienteSeleccionado(c)}
                  style={{
                    padding: "0.6rem",
                    cursor: "pointer",
                    borderRadius: "6px",
                    backgroundColor:
                      clienteSeleccionado?.id_cliente === c.id_cliente
                        ? "#e5e7eb"
                        : "transparent",
                  }}
                >
                  {c.nombre} {c.apellidos}
                </div>
              ))}
            </div>

            <button
              onClick={asignarPlan}
              style={{
                marginTop: "1rem",
                padding: "0.8rem",
                backgroundColor: "#1E3A8A",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                width: "100%",
              }}
            >
              Confirmar
            </button>

            <button
              onClick={() => setMostrarModal(false)}
              style={{
                marginTop: "0.5rem",
                background: "none",
                border: "none",
                color: "red",
                cursor: "pointer",
                width: "100%",
              }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Planes;