import fs from "node:fs";
import path from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { handleChatRequest } from "./server/chatHandler";

function attachChatMiddleware(
  middlewares: {
    use: (
      path: string,
      fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void
    ) => void;
  },
  rootDir: string
) {
  middlewares.use("/api/chat", (req, res, next) => {
    if (req.method !== "POST") {
      if (req.method === "OPTIONS") {
        res.statusCode = 204;
        res.end();
        return;
      }
      next();
      return;
    }

    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) req.destroy();
    });
    req.on("end", async () => {
      try {
        const parsed = JSON.parse(raw || "{}") as { messages?: unknown };
        const result = await handleChatRequest(parsed.messages, rootDir);
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(result));
      } catch {
        res.statusCode = 400;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: "Invalid chat request" }));
      }
    });
  });
}

function makChatApiPlugin(): Plugin {
  return {
    name: "mak-chat-api",
    configureServer(server) {
      attachChatMiddleware(server.middlewares, server.config.root);
    },
    configurePreviewServer(server) {
      attachChatMiddleware(server.middlewares, server.config.root);
    },
  };
}

export default defineConfig({
  envDir: fs.existsSync(path.resolve(__dirname, ".env")) ? "." : "..",
  plugins: [react(), makChatApiPlugin()],
  ssr: {
    noExternal: ["react-helmet-async"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/framer-motion")) return "motion";
          if (id.includes("node_modules/lucide-react")) return "icons";
          if (id.includes("node_modules/react-router")) return "router";
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/tests/setup.ts",
    include: ["src/tests/**/*.test.{ts,tsx}"],
  },
});
