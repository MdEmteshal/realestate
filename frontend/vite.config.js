import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Basic Vite config with the React plugin enabled.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // the frontend runs here
  },
});
