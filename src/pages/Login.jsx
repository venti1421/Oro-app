import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Todos los campos son obligatorios");
      return;
    }

    if (!email.endsWith("@gold-app.com.co")) {
      setError("Debes usar un correo corporativo (@gold-app.com.co)");
      return;
    }

    setError("");
    login(email);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_center,_#60a5fa,_#020617)]">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl w-[90%] max-w-md">
        
        <h2 className="text-white text-3xl font-bold mb-6 text-center">
          Iniciar Sesión
        </h2>

        {/* 🔴 Error bonito */}
        {error && (
          <div className="bg-red-500/20 border border-red-400 text-red-200 p-3 rounded-lg text-sm mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          
          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-black py-2 rounded-lg font-semibold transition"
          >
            Entrar
          </button>
        </form>

        <p className="text-gray-300 text-sm mt-4 text-center">
          ¿No tienes cuenta?{" "}
          <Link to="/" className="text-yellow-400 hover:underline">
            Volver al inicio
          </Link>
        </p>

      </div>
    </div>
  );
}