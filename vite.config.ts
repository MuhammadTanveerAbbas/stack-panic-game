import { defineConfig, loadEnv } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import {
  GROQ_MODEL,
  GROQ_URL,
  buildMessages,
  isTaskType,
  sanitizeTitle,
} from "./api/_lib/groq";

/**
 * Mirrors api/generate-task.ts during `vite dev`, so the client always calls
 * /api/generate-task and never holds the Groq key. Production uses the real
 * serverless function on Vercel.
 */
function groqDevMiddleware(apiKey: string | undefined): Plugin {
  return {
    name: "groq-dev-middleware",
    configureServer(server) {
      server.middlewares.use("/api/generate-task", (req, res) => {
        res.setHeader("content-type", "application/json");
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: "Method not allowed" }));
          return;
        }
        if (!apiKey) {
          res.statusCode = 503;
          res.end(JSON.stringify({ error: "AI is not configured" }));
          return;
        }
        let body = "";
        req.on("data", (chunk) => (body += chunk));
        req.on("end", async () => {
          try {
            const { type } = JSON.parse(body || "{}");
            if (!isTaskType(type)) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: "Unknown task type" }));
              return;
            }
            const upstream = await fetch(GROQ_URL, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`,
              },
              body: JSON.stringify({
                model: GROQ_MODEL,
                messages: buildMessages(type),
                temperature: 0.8,
                max_tokens: 30,
              }),
            });
            if (!upstream.ok) {
              res.statusCode = 502;
              res.end(JSON.stringify({ error: "Upstream AI error" }));
              return;
            }
            const data = (await upstream.json()) as {
              choices?: Array<{ message?: { content?: string } }>;
            };
            const title = sanitizeTitle(data.choices?.[0]?.message?.content);
            if (!title) {
              res.statusCode = 502;
              res.end(JSON.stringify({ error: "Empty AI response" }));
              return;
            }
            res.end(JSON.stringify({ title }));
          } catch {
            res.statusCode = 502;
            res.end(JSON.stringify({ error: "AI request failed" }));
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [react(), groqDevMiddleware(env.GROQ_API_KEY)],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
