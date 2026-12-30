import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { GET } from "./api/pinned.ts";

// Serves the Vercel function during `npm run dev` and `npm run preview`.
function pinnedApi(): Plugin {
  const handler = async (_req: unknown, res: import("http").ServerResponse) => {
    const response = await GET();
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(await response.text());
  };

  return {
    name: "pinned-api",
    configureServer: (server) => void server.middlewares.use("/api/pinned", handler),
    configurePreviewServer: (server) => void server.middlewares.use("/api/pinned", handler),
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    pinnedApi(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});