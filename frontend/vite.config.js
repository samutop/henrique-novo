import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/livros": "http://localhost:3000",
      "/usuarios": "http://localhost:3000",
      "/api-docs": "http://localhost:3000",
    },
  },
});
