
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

export default defineConfig(({ command }) => ({
  base: "/gowtham-portfolio/",

  server: { port: 8080 },

  resolve: {
    tsconfigPaths: true,
    dedupe: ["react", "react-dom"],
  },

  plugins: [
    tailwindcss(),

    tanstackStart({
      server: { entry: "server" },
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: true,
        autoSubfolderIndex: true,
        crawlLinks: true,
        failOnError: true,
      },
    }),

    react(),

    command === "build" &&
      nitro({ preset: "static" }),
  ],
}));
