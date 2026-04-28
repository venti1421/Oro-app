import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_center,_#60a5fa,_#020617)]">
      
      <div className="text-center">
        <h1 className="text-white text-4xl font-bold mb-6">
          Oro App 💰
        </h1>

        <Link
          to="/login"
          className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-lg font-semibold transition"
        >
          Ir a Login
        </Link>
      </div>

    </div>
  );
}