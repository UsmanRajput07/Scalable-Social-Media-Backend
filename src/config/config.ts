import { config } from "dotenv";
config();
const _config = {
  port: process.env.PORT || 5500,
  env: process.env.NODE_ENV || "development",
  dataBaseUrl: process.env.DATABASE_URL,
};

export const _configFile = Object.freeze(_config);
