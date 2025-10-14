/*import { Hono } from "hono";
import { drizzle } from "drizzle-orm/neon-http";
import { users } from "./schemas/UserSchema.js";
import { neon } from "@neondatabase/serverless";
import "dotenv/config";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

const app = new Hono();

app.get("/", async (c) => {
  const allUsers = await db.select().from(users);
  return c.json(allUsers);
});

export default app;
*/

// 1️⃣ Load environment variables first
import "dotenv/config";
import app from "./app";

// Start the Bun server
Bun.serve({
  fetch: app.fetch,
  port: 3000,
});

console.log("🚀 Server running on http://localhost:3000");
