import { db } from "../config/db.js";

export const addComment = async (usuarioId, acaoId, conteudo) => {
  return db.execute(
    `INSERT INTO comentarios (usuarios_id, acoes_id, conteudo, comentario_criado)
     VALUES (?, ?, ?, NOW())`,
    [usuarioId, acaoId, conteudo]
  );
};