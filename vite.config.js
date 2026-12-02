import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
  server: {
    host: true,
    port: 5174,
    proxy: {
      "/api/judgeme": {
        target: "https://judge.me",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/judgeme/, "/api/v1"),
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          router: ["react-router-dom"],
          redux: ["@reduxjs/toolkit", "react-redux", "redux-persist"],
        },
      },
    },
  },
  preview: {
    // This helps during development preview
    host: true,
    port: 4173,
  },
});
