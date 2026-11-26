import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// /api/... diteruskan ke API Kelas Node (bab 14) di port 3000, tanpa awalan /api.
// Karena alamatnya sama (localhost:5173), cookie login ikut terkirim tanpa perlu CORS.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": { target: "http://localhost:3000", rewrite: (p) => p.replace(/^\/api/, "") },
    },
  },
});
