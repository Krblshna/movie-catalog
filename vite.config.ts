import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vitest/config";
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
    css: true,
    env: {
      VITE_API_URL: "https://kinopoiskapiunofficial.tech/api/v2.2/",
      "VITE_X-API-KEY": "test-key",
    },
  },
  resolve: {
    alias: {
      $: path.resolve(import.meta.dirname, "./src"),
    },
  },
});
