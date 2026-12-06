const API_URL = "http://127.0.0.1:5000/api";

// Función para consultar el backend
async function peticion(url, opciones = {}) {

    try {
        const respuesta = await fetch(`${API_URL}${url}`, {
            ...opciones,
            headers: {
                "Content-Type": "application/json",
                ...opciones.headers
            }
        });

        const datos = await respuesta.json();

        if (!respuesta.ok) {
            return {
                error: datos.error || datos.mensaje || "Ocurrió un error"
            };
        }

        return datos;

    } catch (error) {
        console.error("Error de conexión:", error);

        return {
            error: "No se pudo conectar con el servidor"
        };
    }
}

// Registrar un cliente
async function registro(datos) {
    return peticion("/registro", {
        method: "POST",
        body: JSON.stringify(datos)
    });
}

// Iniciar sesión
async function login(datos) {
    return peticion("/login", {
        method: "POST",
        body: JSON.stringify(datos)
    });
}

// Consultar perfil
async function perfil() {

    const token = localStorage.getItem("token");

    return peticion("/perfil", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}


// Consultar productos
async function productos() {
    return peticion("/productos");
}

// Consultar categorías
async function categorias() {
    return peticion("/categorias");
}

export const api = {
    registro,
    login,
    perfil,
    productos,
    categorias
};