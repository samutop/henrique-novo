import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Livros da Bíblia",
      version: "1.0.0",
      description: "API para consultar e administrar os livros da Bíblia.",
    },
    servers: [{ url: "http://localhost:3000" }],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      },
      schemas: {
        Livro: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            nome: { type: "string", example: "Gênesis" },
            "AT NT": { type: "string", enum: ["AT", "NT"], example: "AT" },
            quantidadeCapitulos: { type: "integer", example: 50 },
          },
        },
        DadosLivro: {
          type: "object",
          required: ["nome", "AT NT", "quantidadeCapitulos"],
          properties: {
            nome: { type: "string" },
            "AT NT": { type: "string", enum: ["AT", "NT"] },
            quantidadeCapitulos: { type: "integer", minimum: 1 },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
};

export const swaggerUiOptions = {
  customCss: ".swagger-ui .topbar { display: none }",
  customSiteTitle: "API Livros da Bíblia",
};

export default swaggerJsdoc(options);
