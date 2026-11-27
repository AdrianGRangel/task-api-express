import express from "express";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";
import { env } from "./config/env.js";

let connectionPromise: Promise<void> | null = null;

const ensureDatabase = async (): Promise<void> => {
  if (!connectionPromise) {
    connectionPromise = connectDatabase({
      uri: env.MONGODB_URI,
      dbName: env.MONGODB_DB_NAME,
    }).catch((error: unknown) => {
      connectionPromise = null;
      throw error;
    });
  }

  await connectionPromise;
};

const vercelApp = express();

vercelApp.set("trust proxy", 1);

vercelApp.use(async (_req, res, next) => {
  try {
    await ensureDatabase();
    next();
  } catch (error: unknown) {
    const details =
      error instanceof Error
        ? { name: error.name, message: error.message }
        : { message: String(error) };
    console.error("No fue posible conectar con MongoDB en Vercel.", details);
    res.status(503).json({
      error: {
        code: "DATABASE_UNAVAILABLE",
        message: "No fue posible conectar con la base de datos.",
      },
    });
  }
});

vercelApp.use(app);

export default vercelApp;
