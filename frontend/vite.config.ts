import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import Components from "unplugin-vue-components/vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const backend = env.VITE_BACKEND_PROXY || "http://localhost:5000";

  return {
    plugins: [vue(), tailwindcss(), Components()],
    build: {
      emptyOutDir: true,
      outDir: "../backend/src/static",
    },
    server: {
      port: 5173,
      proxy: {
        "/screening": { target: backend, changeOrigin: true },
        "/health": { target: backend, changeOrigin: true },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
  };
});
