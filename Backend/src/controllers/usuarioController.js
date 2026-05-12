import { findUserByEmail, createUser } from "../models/usuarioModel.js";
import crypto from "crypto";

// ✅ CADASTRAR
const publicUser = (usuario) => ({
  id: usuario.id,
  nome: usuario.nome,
  email: usuario.email,
  avatar: usuario.avatar
});

const hashSenha = (senha) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(senha, salt, 100000, 64, "sha512").toString("hex");
  return `pbkdf2$${salt}$${hash}`;
};

const compararSenha = (senha, senhaSalva) => {
  if (!senhaSalva) return false;

  if (senhaSalva.startsWith("pbkdf2$")) {
    const [, salt, hashSalvo] = senhaSalva.split("$");
    const hashDigitado = crypto.pbkdf2Sync(senha, salt, 100000, 64, "sha512").toString("hex");
    return crypto.timingSafeEqual(Buffer.from(hashSalvo, "hex"), Buffer.from(hashDigitado, "hex"));
  }

  return senha === senhaSalva;
};

export const cadastrar = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({ message: "Campos obrigatórios" });
    }

    const existe = await findUserByEmail(email);

    if (existe) {
      return res.status(400).json({ message: "Usuário já existe" });
    }

    const hash = hashSenha(senha);
    const avatar = `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(nome)}&backgroundColor=633bbc&textColor=ffffff`;
    const usuario = await createUser(nome, email, hash, avatar);

    return res.status(201).json({ success: true, usuario });
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);
    return res.status(500).json({ message: "Erro no servidor ao cadastrar usuário" });
  }
};

// ✅ LOGIN (FORA DA FUNÇÃO!)
export const login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        message: "Email e senha são obrigatórios"
      });
    }

    const usuario = await findUserByEmail(email);

    if (!usuario) {
      return res.status(401).json({
        message: "usuario não existe"
      });
    }

    const senhaValida = compararSenha(senha, usuario.senha);

    if (!senhaValida) {
      return res.status(401).json({
        message: "Email ou senha incorretos"
      });
    }

    return res.json({ usuario: publicUser(usuario) });
  } catch (error) {
    console.error("Erro ao fazer login:", error);
    return res.status(500).json({ message: "Erro no servidor ao fazer login" });
  }
};
