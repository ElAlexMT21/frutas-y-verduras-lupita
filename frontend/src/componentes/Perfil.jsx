import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../services/api";

function Perfil() {

    const navigate = useNavigate();

    // Guardar los datos del usuario
    const [datos, setDatos] = useState(null);

    // Guardar mensajes de respuesta
    const [msj, setMsj] = useState("");

    // Comprobar la sesión y cargar el perfil
    useEffect(() => {

        if (!localStorage.getItem("token")) {
            navigate("/login");
            return;
        }

        // Consultar los datos del usuario
        const cargarPerfil = async () => {

            const res = await api.perfil();

            if (res.error) {
                setMsj(res.error);
            } else {
                setDatos(res.datos);
            }
        };

        cargarPerfil();

    }, [navigate]);

    // Cerrar sesión
    const cerrarSesion = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        localStorage.removeItem("tipo");

        navigate("/login");
    };

    return (

        <div className="perfil-contenedor">

            <div className="perfil-card">

                <h2>Mi perfil</h2>

                <p>Bienvenido a Frutas y Verduras Lupita</p>

                {msj && (
                    <p className="mensaje-error">
                        {msj}
                    </p>
                )}

                {datos && (

                    <div className="perfil-datos">

                        <div className="perfil-dato">
                            <strong>Nombre:</strong>
                            <span>{datos.nombre}</span>
                        </div>

                        <div className="perfil-dato">
                            <strong>Apellidos:</strong>
                            <span>{datos.apellidos}</span>
                        </div>

                        <div className="perfil-dato">
                            <strong>Correo:</strong>
                            <span>{datos.correo}</span>
                        </div>

                        <div className="perfil-dato">
                            <strong>Teléfono:</strong>
                            <span>{datos.telefono || "No registrado"}</span>
                        </div>

                        <div className="perfil-dato">
                            <strong>Tipo de cuenta:</strong>
                            <span>{datos.rol}</span>
                        </div>

                    </div>

                )}

                {!datos && !msj && (
                    <p>Cargando información...</p>
                )}

                <button
                    className="boton-cerrar-sesion"
                    onClick={cerrarSesion}
                >
                    Cerrar sesión
                </button>

                <button
                    className="boton-regresar"
                    onClick={() => navigate("/")}
                >
                    Volver a la tienda
                </button>

            </div>

        </div>
    );
}

export default Perfil;