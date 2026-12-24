import type { RequestHandler } from "express";

export const requestId: RequestHandler = (req, res, next) => {
  const id = req.header("x-request-id") ?? crypto.randomUUID();

  res.locals.requestId = id;
  res.set("X-Request-Id", id);

  next();
};