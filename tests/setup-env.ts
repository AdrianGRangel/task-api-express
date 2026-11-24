import { env } from "node:process";

env.NODE_ENV = "test";
env.APP_VERSION = "1.0.0-test";
env.PORT = "3000";
env.PUBLIC_API_URL = "http://localhost:3000";
env.TRUST_PROXY_HOPS = "0";
env.MONGODB_URI = "mongodb://127.0.0.1:27017/task_api_test";
env.MONGODB_DB_NAME = "task_api_test";
env.JWT_SECRET = "0123456789abcdef0123456789abcdef";
env.JWT_EXPIRES_IN = "1h";
env.JWT_ISSUER = "task-api-express";
env.JWT_AUDIENCE = "task-api-client";
env.CORS_ORIGIN = "http://localhost:5173";
env.AUTH_RATE_LIMIT_WINDOW_MS = "900000";
env.AUTH_RATE_LIMIT_MAX = "100";
