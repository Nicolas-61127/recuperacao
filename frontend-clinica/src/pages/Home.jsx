import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Clínica de Fisioterapia Vida Ativa</h1>
      <p>Bem-vindo! Cuidando da sua saúde e bem-estar.</p>
      <Link to="/agendamento">
        <button>Agendar consulta</button>
      </Link>
    </div>
  );
}
