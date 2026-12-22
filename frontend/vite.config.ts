import fs from "node:fs";
import path from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { handleChatRequest } from "./server/chatHandler";
import { handleContactRequest } from "./server/contactHandler";

function attachJsonPostMiddleware(
  middlewares: {
    use: (
      path: string,
      fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void
    ) => void;
  },
  route: string,
  handler: (parsed: Record<string, unknown>) => Promise<unknown>
) {
  middlewares.use(route, (req, res, next) => {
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
      if (raw.length > 128 * 1024) req.destroy();
    });
    req.on("end", async () => {
      try {
        const parsed = JSON.parse(raw || "{}") as Record<string, unknown>;
        const result = await handler(parsed);
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(result));
      } catch (err) {
        res.statusCode = 400;
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            error: err instanceof Error ? err.message : "Invalid request",
          })
        );
      }
    });
  });
}

function makApiPlugin(): Plugin {
  const mount = (
    middlewares: Parameters<typeof attachJsonPostMiddleware>[0],
    rootDir: string
  ) => {
    attachJsonPostMiddleware(middlewares, "/api/chat", (body) =>
      handleChatRequest(body.messages, rootDir)
    );
    attachJsonPostMiddleware(middlewares, "/api/contact", (body) =>
      handleContactRequest(body, rootDir)
    );
  };

  return {
    name: "mak-api-middleware",
    configureServer(server) {
      mount(server.middlewares, server.config.root);
    },
    configurePreviewServer(server) {
      mount(server.middlewares, server.config.root);
    },
  };
}

export default defineConfig({
  envDir: fs.existsSync(path.resolve(__dirname, ".env")) ? "." : "..",
  plugins: [react(), makApiPlugin()],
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
