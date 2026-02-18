import { Prisma } from "@prisma/client";

import { logger } from "../utils/logger.js";

export const errorMiddleware = (err, req, res, next) => {
  const logPayload = {
    method: req.method,
    url: req.originalUrl,
    body: JSON.stringify(req.body),
    message: err.message,
    stack: err.stack,
  };

  logger.error(logPayload, err.message);

  // Prisma known errors (like unique constraint)
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Duplicate field value",
        // meta: ``,
      });
    }

    return res.status(400).json({
      success: false,
      message: "Database request error",
      code: err.code,
    });
  }

  // Prisma initialization error
  if (err.name === Prisma.PrismaClientInitializationError) {
    return res
      .status(500)
      .json({ success: false, message: "Database connection failed" });
  }

  // Postgres auth error (SCRAM etc)
  if (err.message?.includes("SASL")) {
    return res.status(500).json({
      success: false,
      message: "Database authentication failed",
    });
  }

  // Fallback
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};
