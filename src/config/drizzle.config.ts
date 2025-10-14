

import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/schemas/UserSchema.ts",
  dialect: "postgresql",
  out: "./drizzle",
  dbCredentials: {
  url: process.env.DATABASE_URL!,
},

});

/*
import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: "./src/schemas/UserSchema.ts",
  out: "./drizzle",
  driver: "neon-http" as any,
  dbCredentials: {
    connectionString: process.env.DATABASE_URL!,
  },
});

*/

