import { useState } from "react";

export default function Agendamento() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [servico, setServico] = useState("");
  const [mensagem, setMensagem] = useState("");

  const enviarFormulario = async (e) => {
    e.preventDefault();

    const dados = { nome, telefone, servico };

    try {
      const resposta = await fetch("http://localhost:3001/api/agendamentos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        setMensagem("Erro: " + resultado.erro);
        return;
      }

      setMensagem("Agendamento realizado com sucesso!");
      setNome(""); setTelefone(""); setServico("");
    } catch (error) {
      setMensagem("Erro ao conectar com a API.");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Agendar Consulta</h1>

      <form onSubmit={enviarFormulario}>
        <div>
          <label>Nome:</label><br/>
          <input value={nome} onChange={e => setNome(e.target.value)} />
        </div>

        <div>
          <label>Telefone:</label><br/>
          <input value={telefone} onChange={e => setTelefone(e.target.value)} />
        </div>

        <div>
          <label>Serviço desejado:</label><br/>
          <input value={servico} onChange={e => setServico(e.target.value)} />
        </div>

        <button type="submit" style={{ marginTop: 10 }}>
          Enviar
        </button>
      </form>

      {mensagem && <p style={{ marginTop: 20 }}>{mensagem}</p>}
    </div>
  );
}
