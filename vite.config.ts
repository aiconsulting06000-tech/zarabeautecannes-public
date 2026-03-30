import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  assetsInclude: ["**/*.mp4"],
  server: {
    host: "::",
    port: parseInt(process.env.PORT || "5174"),
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          ui: ["framer-motion", "@radix-ui/react-accordion", "@radix-ui/react-dialog"],
          i18n: [
            "./src/i18n/locales/fr.ts",
            "./src/i18n/locales/en.ts",
            "./src/i18n/locales/it.ts",
            "./src/i18n/locales/ar.ts",
            "./src/i18n/locales/ru.ts",
            "./src/i18n/locales/zh.ts",
          ],
        },
      },
    },
  },
}));
