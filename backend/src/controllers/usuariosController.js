import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as usuariosModel from "../models/usuariosModel.js";

function usuarioSeguro(usuario) {
  return { id: usuario.id, nome: usuario.nome, email: usuario.email };
}

export async function cadastrar(req, res) {
  const { nome, email, senha } = req.body ?? {};
  if (typeof nome !== "string" || !nome.trim() || typeof email !== "string" || !email.trim()) {
    return res.status(400).json({ mensagem: "Informe nome e e-mail válidos" });
  }
  if (typeof senha !== "string" || senha.length < 8) {
    return res.status(400).json({ mensagem: "A senha deve ter pelo menos 8 caracteres" });
  }

  const emailNormalizado = email.trim().toLowerCase();
  try {
    const usuario = await usuariosModel.criar({
      nome: nome.trim(),
      email: emailNormalizado,
      senhaHash: await bcrypt.hash(senha, 10),
    });
    return res.status(201).json({ mensagem: "Usuário cadastrado com sucesso", usuario });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ mensagem: "Este e-mail já está cadastrado" });
    }
    throw error;
  }
}

export async function login(req, res) {
  const { email, senha } = req.body ?? {};
  if (typeof email !== "string" || typeof senha !== "string") {
    return res.status(400).json({ mensagem: "Informe e-mail e senha" });
  }
  const usuario = await usuariosModel.buscarPorEmail(email.trim().toLowerCase());
  if (!usuario || !(await bcrypt.compare(senha, usuario.senhaHash))) {
    return res.status(401).json({ mensagem: "Usuário ou senha inválidos" });
  }
  const token = jwt.sign(
    { nome: usuario.nome, email: usuario.email },
    process.env.JWT_SECRET,
    { subject: usuario.id, expiresIn: process.env.JWT_EXPIRES_IN || "2h" },
  );
  res.status(200).json({ mensagem: "Login realizado com sucesso", token, usuario: usuarioSeguro(usuario) });
}
