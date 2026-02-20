import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import checkoutRouter from "./routes/checkout";
import webhookRouter from "./routes/webhook";
import emailsRouter from "./routes/emails";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // IMPORTANT: Register webhook route BEFORE express.json()
  // Webhook needs raw body for signature verification
  app.use("/api/stripe", webhookRouter);

  // Now register other middleware
  app.use(express.json());

  // Register checkout routes
  app.use("/api", checkoutRouter);

  // Register email routes
  app.use("/api", emailsRouter);

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
