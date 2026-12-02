import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

const CDN = "https://storage.googleapis.com/eycodex/batu-surucu-kursu/assets";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "script-defer",
      includeAssets: [],
      manifest: {
        id: "/",
        name: "Batu Sürücü Kursu — Ehliyet & e-Sınav",
        short_name: "Batu Kurs",
        description:
          "Ehliyet e-sınavına hazırlan: çıkmış soru tarzında deneme sınavları, konu testleri, yanlış analizi. Batu Sürücü Kursu resmi uygulaması.",
        lang: "tr",
        dir: "ltr",
        start_url: "/?kaynak=uygulama",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#0a0a0c",
        theme_color: "#0a0a0c",
        categories: ["education", "navigation"],
        icons: [
          { src: `${CDN}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
          { src: `${CDN}/icons/icon-512.png`, sizes: "512x512", type: "image/png" },
          { src: `${CDN}/icons/maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
        shortcuts: [
          { name: "Deneme Sınavı Başlat", short_name: "Deneme", url: "/sinav/deneme/1" },
          { name: "Hızlı Test (20 Soru)", short_name: "Hızlı Test", url: "/sinav/hizli" },
          { name: "Yanlışlarım", short_name: "Yanlışlar", url: "/sinav/yanlislarim" },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/^\/api\//, /^\/health/],
        globPatterns: ["**/*.{js,css,html,svg,woff2}"],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === "https://storage.googleapis.com",
            handler: "CacheFirst",
            options: {
              cacheName: "batu-cdn",
              expiration: { maxEntries: 260, maxAgeSeconds: 60 * 60 * 24 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: ({ url }) =>
              url.origin === "https://fonts.googleapis.com" || url.origin === "https://fonts.gstatic.com",
            handler: "StaleWhileRevalidate",
            options: { cacheName: "batu-fonts", cacheableResponse: { statuses: [0, 200] } },
          },
        ],
      },
    }),
  ],
  server: {
    port: 5173,
    proxy: { "/api": "http://127.0.0.1:3000" },
  },
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/") || id.includes("node_modules/react-router")) {
            return "react-vendor";
          }
          if (id.includes("node_modules/motion") || id.includes("node_modules/framer-motion")) {
            return "motion-vendor";
          }
          if (id.includes("node_modules/lucide-react")) {
            return "icons-vendor";
          }
        },
      },
    },
  },
});
