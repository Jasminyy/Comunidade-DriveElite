import { db } from "../config/db.js";

export const findUserByEmail = async (email) => {
  const [rows] = await db.execute(
    `SELECT idusuarios AS id, nome, email, senha, avatar, criado
     FROM usuarios
     WHERE email = ?`,
    [email]
  );
  return rows[0];
};

export const createUser = async (nome, email, senha, avatar) => {
  const [result] = await db.execute(
    `INSERT INTO usuarios (nome, email, senha, avatar, criado)
     VALUES (?, ?, ?, ?, NOW())`,
    [nome, email, senha, avatar]
  );
  return {
    id: result.insertId,
    nome,
    email,
    avatar
  };
};