import express from "express";
import {login} from "../controllers/authController.js";
import {
    getAcoes,
    toggleLike,
    createComentario,
    createAcao
} from "../controllers/acaoController.js";

const router = express.Router();

router.post("/login", login);
router.get("/acoes", getAcoes);
router.post("/like", auth, toggleLike);
router.post("/comentario", auth, createComentario);
router.post("/acao", createAcao);

export default router;