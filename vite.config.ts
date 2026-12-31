import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  appType: 'mpa',
  preview: {
    allowedHosts: process.env.CODEX_PREVIEW_HOST ? [process.env.CODEX_PREVIEW_HOST] : [],
  },
})
