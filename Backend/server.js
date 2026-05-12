import 'dotenv/config';
import express from 'express';
import cors from "cors";

import authRoutes from "../Backend/src/routes/usuarioRoutes.js";
import acaoRoutes from "../Backend/src/routes/acaoRoutes.js";

const app = express();

import { db, testConnection } from './src/config/db.js';

app.use(cors());
app.use(express.json());

app.use("/", authRoutes);
app.use("/", acaoRoutes);

// servidor rodando
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000 🚀");
});