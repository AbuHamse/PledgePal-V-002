import { Hono } from "hono";
import {logger} from 'hono/logger';
import { neon } from "@neondatabase/serverless";
import user from "./src/routes/user.routes.js";

// const app = new Hono({getPath: (req) => req.url.replace(/^https?:\/([^?]+).*$/, '$1')});

const app = new Hono();
// Neon DB connection
const sql = neon(process.env.DATABASE_URL!);

// Basic route
app.get("/", (c) => c.text("Hono + Bun + Neon is running 🚀"));

app.use('*', logger())

app.route('/user', user)

// Example: Fetch current DB time
app.get("/time", async (c) => {
  try {
    const result = await sql`SELECT NOW()`;
    return c.json({ time: result[0].now });
  } catch (err) {
    console.error("Database error:", err);
    return c.text("Database connection failed", 500);
  }
});

export default app;
