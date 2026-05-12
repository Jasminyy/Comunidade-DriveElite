import { addComment } from "../models/comentariosModel.js";

export const criarComentario = async (req, res) => {
  try {
    const usuarioId = req.usuarioId;
    const { acaoId, conteudo } = req.body;

  if (!acaoId) {
      return res.status(400).json({ message: "Ação obrigatória" });
    }

    if (!conteudo || conteudo.length < 3) {
      return res.status(400).json({
        message: "Não é possível enviar um comentário vazio"
      });
    }

  await addComment(usuarioId, acaoId, conteudo);

 return res.status(201).json({ success: true });
  } catch (error) {
    console.error("Erro ao comentar ação:", error);
    return res.status(500).json({ message: "Erro no servidor ao comentar ação" });
  }
};