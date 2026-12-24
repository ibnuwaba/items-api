import express from "express";
import { itemsRouter } from "./routes/items.js";
import { logger } from "./middleware/logger.js";
import { requestId } from "./middleware/request-id.js";
import { notFound } from "./middleware/not-found.js";
import { errorHandler } from "./middleware/error-handler.js";


const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());
// Parse incoming JSON request bodies
app.use(express.json());
// Health check endpoint
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
  });
});
app.use("/items", itemsRouter);
export default app;

app.use(notFound);
app.use(errorHandler);
app.get("/test-error", async () => {
  throw new Error("Testing error handler");
});