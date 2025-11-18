import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Agendamento from "./pages/Agendamento";

function App() {
  return (
    <BrowserRouter>
      <header style={{ padding: 20, background: "#eee" }}>
        <Link to="/" style={{ marginRight: 20 }}>Home</Link>
        <Link to="/sobre" style={{ marginRight: 20 }}>Sobre</Link>
        <Link to="/agendamento">Agendamento</Link>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/agendamento" element={<Agendamento />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
