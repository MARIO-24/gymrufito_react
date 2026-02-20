import React, { useState } from "react";

function Contacto() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre || !email || !mensaje) {
      alert("Por favor, completa todos los campos");
      return;
    }
    // Aquí se podría hacer fetch a la API para enviar el mensaje
    setEnviado(true);
    setNombre("");
    setEmail("");
    setMensaje("");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "3rem 1rem",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          backgroundColor: "#f9f9f9",
          padding: "2.5rem",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          Contacto GYM Rufito
        </h2>

        {/* Información */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.8rem",
            marginBottom: "2rem",
            fontSize: "1.1rem",
          }}
        >
          <p>📞 Teléfono: <a href="tel:691922850">542 369 852</a></p>
          <p>✉️ Email: <a href="mailto:mariosanxezr24@gmail.com">gymrufito@gmail.com</a></p>
          <p>📍 Dirección: Calle de la mancuerna 9</p>
        </div>

        {/* Formulario de contacto */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input
            type="text"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={{
              padding: "0.8rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />
          <input
            type="email"
            placeholder="Tu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "0.8rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />
          <textarea
            placeholder="Tu mensaje"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            rows={4}
            style={{
              padding: "0.8rem",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "1rem",
              resize: "none",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "1rem",
              backgroundColor: "#047857",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1rem",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#065f46"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#047857"}
          >
            Enviar mensaje
          </button>
        </form>

        {enviado && (
          <p style={{ marginTop: "1rem", color: "#047857", fontWeight: "bold", textAlign: "center" }}>
            ¡Mensaje enviado correctamente!
          </p>
        )}
      </div>
    </div>
  );
}

export default Contacto;