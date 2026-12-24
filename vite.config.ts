import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/Tpejemplo/",
  plugins: [react()],
  server: { port: 5613, strictPort: true },
  preview: { port: 5613, strictPort: true },
});