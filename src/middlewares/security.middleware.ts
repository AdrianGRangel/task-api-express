import cors, { type CorsOptions } from "cors";
import type { RequestHandler } from "express";
import { ipKeyGenerator, rateLimit } from "express-rate-limit";
import helmetImport from "helmet";
import { env } from "../config/env.js";
import { AppError } from "../errors/app-error.js";

type HelmetOptions = {
  contentSecurityPolicy?: boolean;
};
type HelmetFn = (options?: HelmetOptions) => RequestHandler;

const helmet: HelmetFn =
  typeof helmetImport === "function"
    ? (helmetImport as unknown as HelmetFn)
    : (helmetImport as unknown as { default: HelmetFn }).default;

const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin || origin === env.CORS_ORIGIN) {
      callback(null, true);
      return;
    }
    callback(null, false);
  },
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  exposedHeaders: ["X-Request-Id", "RateLimit", "RateLimit-Policy"],
  maxAge: 600,
};

export const securityHeaders = helmet();
export const documentationSecurityHeaders = helmet({
  contentSecurityPolicy: false,
});
export const corsPolicy = cors(corsOptions);
export const authRateLimiter = rateLimit({
  windowMs: env.AUTH_RATE_LIMIT_WINDOW_MS,
  limit: env.AUTH_RATE_LIMIT_MAX,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  keyGenerator: (req) => ipKeyGenerator(req.ip ?? "unknown"),
  handler(_req, _res, next) {
    next(
      new AppError(
        "Demasiados intentos de autenticación. Intenta más tarde.",
        429,
        "AUTH_RATE_LIMIT_EXCEEDED",
      ),
    );
  },
});
