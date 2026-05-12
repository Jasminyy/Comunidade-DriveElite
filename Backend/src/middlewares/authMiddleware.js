export const auth = (req, res, next) => {
  const usuarioId = req.headers["usuario-id"];

  if (!usuarioId) {
    return res.status(401).json({ message: "usuario não existe" });
  }

  req.usuarioId = usuarioId;
  next();
};
