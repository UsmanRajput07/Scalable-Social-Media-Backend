import "dotenv/config";
import { defineConfig, env } from "prisma/config";
import { _config } from "../src/config/config.js";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
