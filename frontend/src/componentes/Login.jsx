import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";

function Login() {

    const navigate = useNavigate();

    // Guardar los datos del formulario
    const [form, setForm] = useState({
        correo: "",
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

    // Validar el inicio de sesion
    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await api.login(form);

        if (res.error) {

            setMsj({
                tipo: "error",
                texto: res.error
            });

        } else {

            // Guardar los datos de la sesion
            localStorage.setItem("token", res.token);
            localStorage.setItem("usuario", res.usuario);
            localStorage.setItem("tipo", res.tipo);

            setMsj({
                tipo: "ok",
                texto: res.mensaje
            });

            // Redirigir segun el tipo de usuario
            if (res.tipo === "admin") {
                navigate("/admin");
            } else {
                navigate("/perfil");
            }
        }
    };

    return (

        <div className="formulario-contenedor">

            <h2>Bienvenido de nuevo</h2>

            <p>Inicia sesión en Frutas y Verduras Lupita</p>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    name="correo"
                    placeholder="Correo electrónico"
                    value={form.correo}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Contraseña"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Iniciar sesión
                </button>

            </form>

            {msj && (
                <p className={
                    msj.tipo === "error"
                        ? "mensaje-error"
                        : "mensaje-ok"
                }>
                    {msj.texto}
                </p>
            )}

            <p>
                ¿No tienes cuenta?{" "}
                <Link to="/registro">
                    Regístrate aquí
                </Link>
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

export default Login;