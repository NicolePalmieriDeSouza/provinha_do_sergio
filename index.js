import "dotenv/config";
import * as db from "./db.js";
import express from "express";

const port = process.env.PORT || 3000;

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Funcionando",
    });
});

app.get("/clientes/:id", async (req, res) => {
    try {
        const clientes = await db.selectClientes(req.params.id);
        res.json(clientes);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Erro ao buscar clientes",
        });
    }
});

app.get("/clientes", async (req, res) => {
    try {
        const clientes = await db.selectClientes();
        res.json(clientes);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Erro ao buscar clientes",
        });
    }
});

app.get("/teste", (req, res) => {
    res.json({
        message: "Testando...",
    });
});

app.listen(port, () => {
    console.log(`Backend funcionando na porta ${port}`);
});