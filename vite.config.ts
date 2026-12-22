import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import siteCss from "./build/siteCss";

export default defineConfig({
  // siteCss: in production builds, bundles the theme stylesheets into one purged, minified file.
  plugins: [react(), siteCss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
});

