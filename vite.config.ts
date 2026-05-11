import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "components": path.resolve(__dirname, "./src/components"),
      "layouts": path.resolve(__dirname, "./src/layouts"),
      "pages": path.resolve(__dirname, "./src/pages"),
      "features": path.resolve(__dirname, "./src/features"),
      "assets": path.resolve(__dirname, "./src/assets"),
      "hooks": path.resolve(__dirname, "./src/hooks"),
      "store": path.resolve(__dirname, "./src/store"),
      "utils": path.resolve(__dirname, "./src/utils"),
      "styles": path.resolve(__dirname, "./src/styles"),
    },
  },
})
