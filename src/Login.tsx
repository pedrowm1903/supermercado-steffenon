import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white shadow-md rounded-md p-8">
        <h1 className="text-2xl font-bold text-blue-800 mb-2">
          Seja bem-vindo(a)!
        </h1>
        <p className="text-gray-600 mb-6">
          Insira seus dados nos campos abaixo para fazer login
        </p>

        {/* Input Email */}
        <input
          type="text"
          placeholder="Email, CPF ou CNPJ*"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Input Senha */}
        <input
          type="password"
          placeholder="Senha*"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <a
          href="#"
          className="text-sm text-blue-600 hover:underline block mb-4"
        >
          Esqueceu sua senha
        </a>

        {/* Botão Entrar */}
        <button className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 rounded-md transition-colors">
          Entrar
        </button>

        <div className="my-4 border-t"></div>

        {/* Criar conta -> navega para /register */}
        <Link
          to="/register"
          className="w-full block text-center border border-blue-800 text-blue-800 hover:bg-blue-50 font-semibold py-2 rounded-md transition-colors"
        >
          Criar uma conta
        </Link>
      </div>
    </div>
  );
}