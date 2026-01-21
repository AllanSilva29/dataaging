import { defineConfig, loadEnv } from "vite";
import path from "path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiBaseUrl = env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
  
  // Use VITE_API_URL if defined (e.g. from Docker), otherwise derive from base URL or default
  let proxyTarget = env.VITE_API_URL || 'http://localhost:8000';
  
  if (!env.VITE_API_URL && apiBaseUrl.startsWith('http')) {
    proxyTarget = apiBaseUrl.replace('/api/v1', '');
  }

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 5173,
      proxy: {
        "/api": {
          target: proxyTarget,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
