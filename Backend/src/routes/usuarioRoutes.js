import express from "express";
import { login, cadastrar } from "../controllers/usuarioController.js";

const router = express.Router();

router.post("/login", login);
router.post("/cadastrar", cadastrar);
router.post("/register", cadastrar);

export default router;
