import prisma from "../config/prisma.js";

export function listar() {
  return prisma.livro.findMany({ orderBy: { id: "asc" } });
}

export function obterPorId(id) {
  return prisma.livro.findUnique({ where: { id } });
}

export function criar({ nome, testamento, quantidadeCapitulos }) {
  return prisma.livro.create({ data: { nome, testamento, quantidadeCapitulos } });
}

export function editar(id, dados) {
  return prisma.livro.update({ where: { id }, data: dados });
}

export function remover(id) {
  return prisma.livro.delete({ where: { id } });
}
