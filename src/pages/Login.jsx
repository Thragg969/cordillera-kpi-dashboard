import { useState } from "react";
import { login } from "../service/authService";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [mensaje, setMensaje] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
        const response = await login({ username, password });
        localStorage.setItem("token", response.token);
        setMensaje("Login exitoso");
        } catch (error) {
            console.error("Error login:", error);
            console.error("Respuesta backend:", error.response);
            setMensaje(error.response?.data?.error || "Error al iniciar sesión");
        }
    };

    return (
        <div style={{ padding: "2rem" }}>
        <h2>Iniciar Sesión</h2>

        <form onSubmit={handleLogin}>
            <div style={{ marginBottom: "1rem" }}>
            <label>Usuario</label>
            <br />
            <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ingrese usuario"
            />
            </div>

            <div style={{ marginBottom: "1rem" }}>
            <label>Contraseña</label>
            <br />
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingrese contraseña"
            />
            </div>

            <button type="submit">Ingresar</button>
        </form>

        {mensaje && <p>{mensaje}</p>}
        </div>
    );
}