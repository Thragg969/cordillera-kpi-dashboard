import { useState } from "react";
import { register } from "../service/authService";

export default function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [mensaje, setMensaje] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
        const response = await register({ username, password });
        setMensaje(response || "Usuario registrado correctamente");
        setUsername("");
        setPassword("");
        } catch (error) {
            console.error("Error register:", error);
            console.error("Respuesta backend:", error.response);
            setMensaje(error.response?.data?.error || "Error al registrar usuario");
        }
    };

    return (
        <div style={{ padding: "2rem" }}>
        <h2>Registro</h2>

        <form onSubmit={handleRegister}>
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

            <button type="submit">Registrar</button>
        </form>

        {mensaje && <p>{mensaje}</p>}
        </div>
    );
}