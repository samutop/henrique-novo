import { Router } from "express";
import { adicionar, atualizar, obterPorId, obterTodos, remover } from "../controllers/livrosController.js";
import { autenticar } from "../middlewares/autenticar.js";

const router = Router();

/**
 * @swagger
 * /livros:
 *   get:
 *     tags: [livros]
 *     summary: Lista os livros da Bíblia
 *     responses:
 *       200:
 *         description: Lista de livros retornada.
 */
router.get("/", obterTodos);

/**
 * @swagger
 * /livros/{id}:
 *   get:
 *     tags: [livros]
 *     summary: Busca um livro pelo ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Livro encontrado. }
 *       400: { description: ID inválido. }
 *       404: { description: Livro não encontrado. }
 */
router.get("/:id", obterPorId);

/**
 * @swagger
 * /livros:
 *   post:
 *     tags: [livros]
 *     summary: Cadastra um livro (requer token)
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/DadosLivro' }
 *     responses:
 *       201: { description: Livro cadastrado. }
 *       400: { description: Dados inválidos. }
 *       401: { description: Token inválido. }
 */
router.post("/", autenticar, adicionar);

/**
 * @swagger
 * /livros/{id}:
 *   patch:
 *     tags: [livros]
 *     summary: Atualiza parcialmente um livro (requer token)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/DadosLivro' }
 *     responses:
 *       200: { description: Livro atualizado. }
 *       400: { description: Dados inválidos. }
 *       401: { description: Token inválido. }
 *       404: { description: Livro não encontrado. }
 */
router.patch("/:id", autenticar, atualizar);

/**
 * @swagger
 * /livros/{id}:
 *   delete:
 *     tags: [livros]
 *     summary: Exclui um livro (requer token)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Livro excluído. }
 *       401: { description: Token inválido. }
 *       404: { description: Livro não encontrado. }
 */
router.delete("/:id", autenticar, remover);

export default router;
