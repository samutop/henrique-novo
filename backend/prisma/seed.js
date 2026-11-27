import prisma from "../src/config/prisma.js";
import livros from "../src/data/livros.js";

try {
  for (const { id, nome, testamento, quantidadeCapitulos } of livros) {
    await prisma.livro.upsert({
      where: { id },
      update: { nome, testamento, quantidadeCapitulos },
      create: { id, nome, testamento, quantidadeCapitulos },
    });
  }
  console.log(`${livros.length} livros bíblicos inseridos/atualizados.`);
} finally {
  await prisma.$disconnect();
}
