import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),],
  server: {
    port: 3000, // Change port to 3000
    strictPort: true, // Prevent Vite from switching to a different port if 3000 is in use
    open: true, // Open the browser when the server starts (optional)
  },
  base: '/',
  build: {
    outDir: "dist", // Default output folder
  },
})
