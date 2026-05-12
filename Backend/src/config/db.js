import mysql from 'mysql2/promise'; // Corrigido de 'msql' para 'mysql'

export const db = await mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "senai",
  database: process.env.DB_NAME || "comunidade_driveelite",
});

// Esta é a função que estava faltando e causando o erro!
export const testConnection = async () => {
  try {
    await db.ping();
    console.log("Conexão com o banco de dados realizada com sucesso! 🚀");
  } catch (err) {
    console.error("Erro ao conectar ao banco de dados:", err);
  }
};