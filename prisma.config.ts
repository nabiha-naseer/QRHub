import "dotenv/config";
import { defineConfig, env } from "prisma/config";

// Replace port 6543 with 5432 for migrations
const directUrl = env("DATABASE_URL").replace(":6543", ":5432");

export default defineConfig({
  schema: "./prisma/schema.prisma",
  datasource: {
    url: directUrl,
  },
});