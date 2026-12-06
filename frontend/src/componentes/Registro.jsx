import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";

function Registro() {

    const navigate = useNavigate();

    // Guardar los datos del formulario
    const [form, setForm] = useState({
        nombre: "",
        apellidos: "",
        correo: "",
        telefono: "",
        password: ""
    });

    // Guardar mensajes de respuesta
    const [msj, setMsj] = useState(null);

    // Actualizar los campos cuando el usuario escribe
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Enviar información al backend
    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await api.registro(form);

        if (res.error) {
            setMsj({
                tipo: "error",
                texto: res.error
            });
        } else {
            setMsj({
                tipo: "ok",
                texto: res.mensaje
            });

            // Limpiar el formulario
            setForm({
                nombre: "",
                apellidos: "",
                correo: "",
                telefono: "",
                password: ""
            });
        }
    };

    return (
        <div className="formulario-contenedor">

            <h2>Crear una cuenta</h2>

            <p>Únete a Frutas y Verduras Lupita</p>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="apellidos"
                    placeholder="Apellidos"
                    value={form.apellidos}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="correo"
                    placeholder="Correo electrónico"
                    value={form.correo}
                    onChange={handleChange}
                    required
                />

                <input
                    type="tel"
                    name="telefono"
                    placeholder="Teléfono"
                    value={form.telefono}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Contraseña (mínimo 8 caracteres)"
                    value={form.password}
                    onChange={handleChange}
                    minLength="8"
                    required
                />

                <button type="submit">
                    Registrarme
                </button>

            </form>

            {msj && (
                <p className={msj.tipo === "error" ? "mensaje-error" : "mensaje-ok"}>
                    {msj.texto}
                </p>
            )}

            <p>
                ¿Ya tienes cuenta?{" "}
                <Link to="/login">Inicia sesión</Link>
            </p>

            <button
                type="button"
                className="boton-regresar"
                onClick={() => navigate("/")}
            >
                Volver a la tienda
            </button>

        </div>
    );
}

export default Registro;