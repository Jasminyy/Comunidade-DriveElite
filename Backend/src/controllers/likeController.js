import { findLike, addLike, removeLike } from "../models/likeModel.js";

export const toggleLike = async (req, res) => {
   try {
        // MUDE ESTA LINHA:
        const usuarioId = req.headers['usuario-id']; 
        const { acaoId } = req.body;

        // Verificação de segurança (boa prática)
        if (!usuarioId) {
            return res.status(401).json({ message: "Usuário não identificado no cabeçalho" });
        }

        const existing = await findLike(usuarioId, acaoId);

        if (existing) {
            await removeLike(usuarioId, acaoId);
            return res.json({ like: false });
        }

        await addLike(usuarioId, acaoId);
        return res.json({ like: true });
    } catch (error) {
        console.error("Erro no Back-end:", error); // Isso vai aparecer no seu terminal do VS Code (Node)
        return res.status(500).json({ message: "Erro no servidor ao curtir" });
    }
};