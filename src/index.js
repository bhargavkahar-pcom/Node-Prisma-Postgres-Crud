import "dotenv/config";
import express from "express";

import prisma from "./db.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import userRoutes from "./routes/userRoutes.js";
import { logger } from "./utils/logger.js";

const app = express();
app.use(express.json());

app.use("/api/users", userRoutes);

app.use(errorMiddleware);

async function startServer() {
  try {
    await prisma.$connect();
    await prisma.$queryRaw`SELECT 1;`; // force actual DB request
    console.log("DB connected");

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Server running at port ${PORT}`));
  } catch (error) {
    // Fatal startup error
    logger.error(
      { message: error.message, stack: error.stack },
      "❌ Failed to connect to database or start server",
    );

    // Wait a tick to flush logs before exiting
    setTimeout(() => process.exit(1), 100);
  }
}

startServer();

// Graceful shutdown
process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit(0);
});

// Uncaught exceptions (sync errors outside requests)
process.on("uncaughtException", (err) => {
  logger.error(
    { message: err.message, stack: err.stack },
    "Uncaught Exception",
  );
  setTimeout(() => process.exit(1), 100);
});

// Unhandled promise rejections (async errors outside requests)
process.on("unhandledRejection", (reason) => {
  logger.error({ reason }, "Unhandled Rejection");
  setTimeout(() => process.exit(1), 100);
});
