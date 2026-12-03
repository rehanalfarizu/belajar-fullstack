import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./alat/siapkan-uji.js"],
    include: ["**/*.test.{js,jsx}", "**/*.uji.jsx"],
    exclude: ["**/node_modules/**", "**/kunci-kode/**"],
  },
});
