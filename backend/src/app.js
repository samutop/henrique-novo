import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec, { swaggerUiOptions } from "./config/swagger.js";
import livrosRoutes from "./routes/livrosRoutes.js";
import usuariosRoutes from "./routes/usuariosRoutes.js";

const app = express();

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));
app.use("/livros", livrosRoutes);
app.use("/usuarios", usuariosRoutes);

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ mensagem: "JSON inválido" });
  }
  console.error(err);
  res.status(500).json({ mensagem: "Erro interno do servidor" });
});

export default app;
