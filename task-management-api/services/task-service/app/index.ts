import express, { Request, Response } from "express";
import { connectDB } from "./configs/database.js";
import taskRoutes from "./routes/task.route.js";
import swaggerUI from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerSpecs from "./configs/swaggerSpecs.js";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middlewares/error.middleware.js";

const swaggerSpec = swaggerJSDoc(swaggerSpecs);
const PORT = process.env.PORT ?? 5001;
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/tasks", taskRoutes);
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));
app.use(errorHandler);

await connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.info(`Server is running on port ${PORT}...`);
    });
  })
  .catch((error) => {
    console.error("Error in connecting with the database! : ", error);
  });

app.get("/", async (req: Request, res: Response) => {
  res.status(200).json({
    message: "Task service is live...",
  });
});

app.get("/health", async (req: Request, res: Response) => {
  res.status(200).json({
    message: "Task Service is active...",
  });
});
