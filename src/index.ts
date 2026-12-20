import { Elysia } from "elysia";
import { checkDbConnection } from "./db";

const port = Number(process.env.PORT) || 3000;

export const app = new Elysia()
  .get("/", () => ({
    status: "ok",
    message: "ElysiaJS + Drizzle + MySQL backend is running",
  }))
  .get("/health", async ({ set }) => {
    try {
      await checkDbConnection();
      return {
        status: "ok",
        database: "connected",
        message: "ElysiaJS + Drizzle + MySQL backend is running"
      };
    } catch (error) {
      set.status = 503;
      return {
        status: "error",
        database: "disconnected",
        message: error instanceof Error ? error.message : "Unknown database error",
      };
    }
  })
  .listen(port);

console.log(`Server is running at http://localhost:${app.server?.port ?? port}`);
