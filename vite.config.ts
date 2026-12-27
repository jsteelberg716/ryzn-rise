import { defineConfig, loadEnv, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// The files in api/ run on Vercel. This lets the local server answer the two
// that are plain Web handlers. /api/stats, /api/track and /api/tag need the
// real thing.
const EDGE_ROUTES: Record<string, string> = {
  "/api/feedback": "api/feedback.ts",
  "/api/grammar":  "api/grammar.ts",
};

const edgeFunctionsDevPlugin = () => ({
  name: "ryzn-edge-functions-dev",
  apply: "serve" as const,
  configureServer(server: ViteDevServer) {
    server.middlewares.use(async (req, res, next) => {
      const url: string = req.url ?? "";
      const pathname = url.split("?")[0];
      const filePath = EDGE_ROUTES[pathname];
      if (!filePath) return next();

      try {
        const mod = await server.ssrLoadModule(
          path.resolve(__dirname, filePath),
        );
        const handler = mod.default;
        if (typeof handler !== "function") return next();

        // Drain the Node request body and rebuild it as a Web Request
        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(chunk as Buffer);
        const body = chunks.length ? Buffer.concat(chunks) : undefined;

        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) {
          if (Array.isArray(v)) headers.set(k, v.join(", "));
          else if (typeof v === "string") headers.set(k, v);
        }

        const webReq = new Request(`http://localhost${url}`, {
          method: req.method,
          headers,
          body:
            body && req.method !== "GET" && req.method !== "HEAD"
              ? body
              : undefined,
        });

        const webRes: Response = await handler(webReq);
        res.statusCode = webRes.status;
        webRes.headers.forEach((value, key) => res.setHeader(key, value));
        const text = await webRes.text();
        res.end(text);
      } catch (err) {
        console.error("[ryzn-edge-functions-dev]", err);
        res.statusCode = 500;
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ error: "dev-handler error" }));
      }
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // api/grammar.ts reads process.env; Vite keeps .env.local to itself.
  const env = loadEnv(mode, process.cwd(), "");
  if (env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_API_KEY) {
    process.env.ANTHROPIC_API_KEY = env.ANTHROPIC_API_KEY;
  }

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [
      react(),
      mode === "development" && edgeFunctionsDevPlugin(),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
      dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
    },
  };
});
