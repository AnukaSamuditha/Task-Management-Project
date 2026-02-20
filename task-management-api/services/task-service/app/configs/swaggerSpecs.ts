const PORT = process.env.PORT;

const swaggerSpecs = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Task Service API Documentation",
      description:
        "API Documentation for managing the tasks within the platform",
      version: "1.0.0",
      contact: {
        name: "Anuka Samuditha",
        email: "anukasamuditha@gmail.com",
      },
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
      },
    ],
    tags: [
      {
        name: "Tasks",
        description:
          "Task management endpoints for creating, retrieving, updating, and deleting tasks",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },

  apis: ["./app/routes/*.ts"],
};

export default swaggerSpecs;
