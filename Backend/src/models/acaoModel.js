import { db } from "../config/db.js";

export const getAllAcoes = async (limit, offset, tipo) => {
  let query = `
   SELECT
      a.idacoes AS id,
      a.usuarios_id AS usuarioId,
      a.titulo,
      a.descricao,
      a.imagem,
      a.tipo,
      a.criado,
      u.nome,
      u.avatar,
      (SELECT COUNT(*) FROM likes l WHERE l.acoes_id = a.idacoes) AS likes,
      (SELECT COUNT(*) FROM comentarios c WHERE c.acoes_id = a.idacoes) AS comentarios
    FROM acoes a
    JOIN usuarios u ON u.idusuarios = a.usuarios_id
  `;

  const params = [];

  if (tipo) {
    query += " WHERE a.tipo = ?";
    params.push(tipo);
  }

  query += " ORDER BY a.criado DESC LIMIT ? OFFSET ?";
  params.push(Number(limit), Number(offset));

  const [rows] = await db.query(query, params);
  return rows;
};

export const criarAcao = async (data) => {
  const { usuarioId, titulo, descricao, tipo, imagem } = data;

  return db.execute(
    `INSERT INTO acoes (usuarios_id, titulo, descricao, tipo, imagem, criado)
     VALUES (?, ?, ?, ?, ?, NOW())`,
    [usuarioId, titulo, descricao, tipo, imagem]
  );
};

export const countAcoes = async (tipo) => {
  let query = "SELECT COUNT(*) as total FROM acoes";
  const params = [];

  if (tipo) {
    query += " WHERE tipo = ?";
    params.push(tipo);
  }

  const [rows] = await db.query(query, params);
  return rows[0].total;
};