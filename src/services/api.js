const API_URL = "https://api-gymrufito.vercel.app/";

export const getClientes = async () => {
    const response = await fetch(`${API_URL}api/clientes`);
    return await response.json();
};

export const crearCliente = async (cliente) => {
    const response = await fetch(`${API_URL}api/clientes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cliente),
    });
    return await response.json(); // devuelve {mensaje: "..."}
};

export const actualizarCliente = async (id, cliente) => {
    const response = await fetch(`${API_URL}api/clientes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cliente),
    });
    return await response.json();
};

export const eliminarCliente = async (id) => {
    const response = await fetch(`${API_URL}api/clientes/${id}`, {
        method: "DELETE",
    });
    return await response.json();
};