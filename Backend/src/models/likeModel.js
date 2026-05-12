import { db } from "../config/db.js";

export const findLike = async (usuarioId, acaoId) => {
  const [rows] = await db.execute(
    "SELECT * FROM likes WHERE usuarios_id = ? AND acoes_id = ?",
    [usuarioId, acaoId]
  );
  return rows[0];
};

export const addLike = async (usuarioId, acaoId) => {
  return db.execute(
    `INSERT INTO likes (usuarios_id, acoes_id) VALUES (?, ?)`,
    [usuarioId, acaoId]
  );
};

export const removeLike = async (usuarioId, acaoId) => {
  return db.execute(
    "DELETE FROM likes WHERE usuarios_id = ? AND acoes_id = ?",
    [usuarioId, acaoId]
  );
};