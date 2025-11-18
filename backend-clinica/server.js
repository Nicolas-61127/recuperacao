const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

// Configura express
const app = express();
app.use(cors());
app.use(express.json());

// Conexão com MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "clinica_fisio"
});

db.connect((err) => {
    if (err) {
        console.log("Erro ao conectar no MySQL:", err);
        return;
    }
    console.log("MySQL conectado!");
});

// ROTA POST /api/agendamentos
app.post("/api/agendamentos", (req, res) => {
    const { nome, telefone, servico } = req.body;

    if (!nome || !telefone || !servico) {
        return res.status(400).json({ erro: "Todos os campos são obrigatórios" });
    }

    const sql = "INSERT INTO agendamentos (nome, telefone, servico) VALUES (?, ?, ?)";
    db.query(sql, [nome, telefone, servico], (err, result) => {
        if (err) {
            console.log("Erro ao inserir", err);
            return res.status(500).json({ erro: "Erro interno do servidor" });
        }

        res.json({ mensagem: "Agendamento realizado com sucesso!" });
    });
});

// Porta do servidor
app.listen(3001, () => {
    console.log("Servidor rodando na porta 3001");
});
