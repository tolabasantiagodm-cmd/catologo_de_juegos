import { useRef, useState, useEffect } from "react";
import { validarLogin } from "../auth";
import "./Login.css";

export default function Login({ onLogin }) {
    const usuarioRef = useRef(null);
    const [error, setError] = useState(false);
    const claveRef = useRef(null);
    
    useEffect(() => {
        usuarioRef.current.focus();
    }, []);
    
    function manejarLogin() {
        const usuario = usuarioRef.current.value;
        const clave = claveRef.current.value;
 
        if (validarLogin(usuario, clave)) {
            onLogin(usuario);
        } else {
            setError(true);
        }
    }

    return (
    <div className="login-page">
    <div className="login-container">
    <h1>Iniciar sesión</h1>
    <div className="login-campo">
    <label htmlFor="usuario">Usuario</label>
    <input
    type="text"
    id="usuario"
    ref={usuarioRef}
    placeholder="Ingresá tu usuario"
    />
    </div>
    <div className="login-campo">
    <label htmlFor="clave">Contraseña</label>
    <input
    type="password"
    id="clave"
    ref={claveRef}
    placeholder="Ingresá tu contraseña"
    />
    </div>
    <button type="button" onClick={manejarLogin}>
        Ingresar
    </button>
    {error && (
        <p className="login-error">
            Usuario o contraseña incorrectos
            </p>
        )}
        </div>
        </div>
        );
    }
