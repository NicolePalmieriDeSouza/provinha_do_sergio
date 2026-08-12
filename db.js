import { Pool } from "pg";

const pool = new Pool({
    connectionString: process.env.CONNECTION_STRING,
});

export async function connect() {
    try {
        const client = await pool.connect();

        console.log("Conectado ao banco de dados!");

        const res = await client.query("SELECT NOW()");
        console.log(res.rows[0]);

        client.release();

        return pool;
    } catch (error) {
        console.error("Erro ao conectar ao banco:", error);
        throw error;
    }
}

export async function selectClientes() {
    const res = await pool.query("SELECT * FROM cliente");
    return res.rows;
}

export async function selectCliente() {
    const res = await pool.query("SELECT * FROM cliente wehere id_cli=$2", [id]);
    return res.rows;
}