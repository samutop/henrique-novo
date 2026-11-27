import "dotenv/config";
import app from "./app.js";
import prisma from "./config/prisma.js";

const port = Number(process.env.PORT) || 3000;

try {
  await prisma.$connect();
  const server = app.listen(port, () => {
    console.log(`API rodando em http://localhost:${port}`);
    console.log(`Documentação Swagger em http://localhost:${port}/api-docs`);
  });

  const encerrar = async () => {
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };
  process.on("SIGINT", encerrar);
  process.on("SIGTERM", encerrar);
} catch (error) {
  console.error("Não foi possível iniciar a API. Verifique a conexão DATABASE_URL.", error);
  await prisma.$disconnect();
  process.exitCode = 1;
}
