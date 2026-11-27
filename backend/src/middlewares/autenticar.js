import jwt from "jsonwebtoken";

export function autenticar(req, res, next) {
  const authorization = req.headers.authorization;
  const [tipo, token] = authorization?.split(" ") ?? [];

  if (tipo !== "Bearer" || !token || !process.env.JWT_SECRET) {
    return res.status(401).json({ erro: "Token ausente ou inválido" });
  }

  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ erro: "Token inválido ou expirado" });
  }
}
