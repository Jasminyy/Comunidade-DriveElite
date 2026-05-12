import express from "express";
import { auth } from "../middlewares/authMiddleware.js";
import { toggleLike } from "../controllers/likeController.js";
import { criarComentario } from "../controllers/comentarioController.js";
import { listarAcoes, criarAcao } from "../controllers/acaoController.js";

const router = express.Router();

router.get("/acoes", listarAcoes);

router.post("/like", auth, toggleLike);
router.post("/comentario", auth, criarComentario);
router.post("/acao", auth, criarAcao);
router.post("/acoes", auth, criarAcao);

export default router;