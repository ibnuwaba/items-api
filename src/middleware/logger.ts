import type { RequestHandler } from "express";
import { performance } from "node:perf_hooks";

export const logger: RequestHandler = (req, res, next) => {
  const start = performance.now();

  res.on("finish", () => {
    const duration = (performance.now() - start).toFixed(2);
const id = res.locals.requestId;
    console.log(
      `[${id}]${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`,
    );
  });

  next();
};