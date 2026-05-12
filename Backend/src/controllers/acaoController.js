import {
  getAllAcoes,
  criarAcao as criarAcaoModel,
  countAcoes
} from "../models/acaoModel.js";

export const listarAcoes = async (req, res) => {
  try {
    const { page = 1, tipo } = req.query;
    const limit = 4;
    const offset = (Number(page) - 1) * limit;

    const acoes = await getAllAcoes(limit, offset, tipo);
    const totalAcoes = await countAcoes(tipo); // Busca o total
    const totalPages = Math.ceil(totalAcoes / limit); // Calcula total de páginas

    return res.json({
      acoes,
      pagination: {
        CurrentPage: Number(page),
        TotalPages: totalPages,
        TotalAcoes: totalAcoes
      }
    });
  } catch (error) {
    console.error("Erro ao listar ações:", error);
    return res.status(500).json({ message: "Erro no servidor ao listar ações" });
  }
};

export const criarAcao = async (req, res) => {
  try {
    const { titulo, descricao, tipo = "CARROS", imagem } = req.body;
    const usuarioId = req.usuarioId;

    if (!titulo || !descricao) {
      return res.status(400).json({ message: "Campos obrigatórios" });
    }

    await criarAcaoModel({ usuarioId, titulo, descricao, tipo, imagem });
    return res.status(201).json({ success: true });
  } catch (error) {
    console.error("Erro ao criar ação:", error);
    return res.status(500).json({ message: "Erro no servidor ao criar ação" });
  }
};