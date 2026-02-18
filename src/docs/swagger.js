const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Gestor de Tareas",
      version: "1.0.0",
      description: "API REST con autenticación JWT"
    },
    servers: [
      {
        url: "http://localhost:3000"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "integer" },
            email: { type: "string" }
          }
        },
        Task: {
          type: "object",
          properties: {
            id: { type: "integer" },
            titulo: { type: "string" },
            descripcion: { type: "string" },
            fechaLimite: { type: "string", format: "date" },
            completada: { type: "boolean" }
          }
        }
      }
    }
  },
  apis: ["./src/routes/*.js"]
};

const specs = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  specs
};
