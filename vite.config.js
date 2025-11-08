import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/software-speedrun-web-dev/',
  plugins: [react(),
        tailwindcss(),
  ],
})
