import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignUp() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (senha !== confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }
    
    if (senha.length < 6) {
      alert("A senha deve ter pelo menos 6 caracteres!");
      return;
    }
    
    console.log("Dados do cadastro:", {
      nome,
      email,
      cpf,
      telefone,
      senha
    });
    
    alert("Cadastro realizado com sucesso!");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white shadow-md rounded-md p-8">
        <h1 className="text-2xl font-bold text-blue-800 mb-2">
          Crie sua conta!
        </h1>
        <p className="text-gray-600 mb-6">
          Preencha os campos abaixo para criar sua conta
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nome completo*"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="email"
            placeholder="Email*"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="text"
            placeholder="CPF*"
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="tel"
            placeholder="Telefone*"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="password"
            placeholder="Senha* (mínimo 6 caracteres)"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            minLength={6}
          />

          <input
            type="password"
            placeholder="Confirme sua senha*"
            value={confirmarSenha}
            onChange={(e) => setConfirmarSenha(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            minLength={6}
          />

          <button 
            type="submit"
            className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 rounded-md transition-colors mb-4"
          >
            Criar conta
          </button>
        </form>

        <div className="my-4 border-t"></div>

        <Link
          to="/login"
          className="w-full block text-center border border-blue-800 text-blue-800 hover:bg-blue-50 font-semibold py-2 rounded-md transition-colors"
        >
          Já tenho uma conta
        </Link>
      </div>
    </div>
  );
}