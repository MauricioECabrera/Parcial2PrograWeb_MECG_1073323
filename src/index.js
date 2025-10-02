import express from "express";
import dotenv from "dotenv";
import { logger } from "./middlewares/logger.js";
import { errorHandler } from "./middlewares/error-handler.js";
import librosRouter from "./routes/libros.routes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(logger);

const prefix = "/api/v1";

app.get(prefix + "/health", (_req, res) => {
  res.json({ ok: true, message: "API up", time: new Date().toISOString() });
});


app.use(prefix + "/libros", librosRouter);

app.use(errorHandler);

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
  console.log(`API en http://localhost:${PORT}${prefix}`);
});


