import { Router } from "express";
import { cadastrar, login } from "../controllers/usuariosController.js";

const router = Router();

/**
 * @swagger
 * /usuarios/cadastro:
 *   post:
 *     tags: [usuários]
 *     summary: Cadastra uma conta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, email, senha]
 *             properties:
 *               nome: { type: string }
 *               email: { type: string, format: email }
 *               senha: { type: string, minLength: 8 }
 *     responses:
 *       201: { description: Usuário cadastrado. }
 *       409: { description: E-mail já cadastrado. }
 */
router.post("/cadastro", cadastrar);

/**
 * @swagger
 * /usuarios/login:
 *   post:
 *     tags: [usuários]
 *     summary: Autentica uma conta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, senha]
 *             properties:
 *               email: { type: string, format: email }
 *               senha: { type: string }
 *     responses:
 *       200: { description: Login realizado; retorna JWT no campo token. }
 *       401: { description: Credenciais inválidas. }
 */
router.post("/login", login);

export default router;
