import React, { useState, useEffect } from "react";

function Home({ setPagina }) {
  const [resumen, setResumen] = useState({
    clientes: 0,
    activos: 0,
    planesMensual: 0,
    planesTrimestral: 0,
    planesAnual: 0,
  });
  const [cargando, setCargando] = useState(true); // Estado de carga

  // Traer datos de la API al cargar la página
  useEffect(() => {
    fetch("https://api-gymrufito.vercel.app/api/clientes") // Ajusta la URL a tu API
      .then((res) => {
        if (!res.ok) throw new Error("Error en la respuesta de la API");
        return res.json();
      })
      .then((data) => {
        // Calcular resumen
        const clientes = data.length;
        const activos = data.filter((c) => c.activo).length;
        const mensual = data.filter((c) => c.plan_contratado === "Mensual").length;
        const trimestral = data.filter((c) => c.plan_contratado === "Trimestral").length;
        const anual = data.filter((c) => c.plan_contratado === "Anual").length;

        setResumen({
          clientes,
          activos,
          planesMensual: mensual,
          planesTrimestral: trimestral,
          planesAnual: anual,
        });

        setCargando(false); // Termina la carga
      })
      .catch((err) => {
        console.error("Error al cargar clientes:", err);
        setCargando(false); // Termina la carga aunque haya error
      });
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      {cargando ? (
        <p style={{ textAlign: "center", fontSize: "1.2rem" }}>Cargando datos...</p>
      ) : (
        <>
          {/* Bienvenida */}
          <section style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h1 style={{ fontSize: "2.5rem", color: "#1E3A8A" }}>
              Bienvenido a GYM Rufito
            </h1>
            <p style={{ fontSize: "1.2rem", color: "#374151" }}>
              Gestiona tus clientes y planes de manera fácil y rápida.
            </p>
          </section>

          {/* Resumen de clientes y planes */}
          <section
            style={{
              display: "flex",
              justifyContent: "space-around",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "2rem",
            }}
          >
            {[
              { title: "Clientes registrados", value: resumen.clientes, color: "#EFF6FF" },
              { title: "Clientes activos", value: resumen.activos, color: "#D1FAE5" },
              { title: "Planes mensuales", value: resumen.planesMensual, color: "#FEF3C7" },
              { title: "Planes trimestrales", value: resumen.planesTrimestral, color: "#FEE2E2" },
              { title: "Planes anuales", value: resumen.planesAnual, color: "#EDE9FE" },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  flex: "1 1 200px",
                  padding: "1.5rem",
                  backgroundColor: item.color,
                  borderRadius: "8px",
                  textAlign: "center",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                }}
              >
                <h2>{item.value}</h2>
                <p>{item.title}</p>
              </div>
            ))}
          </section>

          {/* Botones rápidos */}
          <section style={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
            <button
              onClick={() => setPagina("gestion")}
              style={{
                padding: "0.8rem 1.5rem",
                backgroundColor: "#1E3A8A",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Ir a Gestión
            </button>
            <button
              onClick={() => setPagina("planes")}
              style={{
                padding: "0.8rem 1.5rem",
                backgroundColor: "#047857",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Ver Planes
            </button>
            <button
              onClick={() => setPagina("contacto")}
              style={{
                padding: "0.8rem 1.5rem",
                backgroundColor: "#B91C1C",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Contacto
            </button>
          </section>
        </>
      )}
    </div>
  );
}

export default Home;