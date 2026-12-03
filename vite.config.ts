import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function discoverBackgrounds(): string[] {
  const bgDir = path.resolve(__dirname, 'public/bg')
  if (!fs.existsSync(bgDir)) return ['/bg/vietnam-courtyard-enriched.png']
  const files = fs
    .readdirSync(bgDir)
    .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
    .sort((a, b) => {
      if (a === 'vietnam-courtyard-enriched.png') return -1
      if (b === 'vietnam-courtyard-enriched.png') return 1
      return a.localeCompare(b)
    })
  return files.length > 0 ? files.map((f) => `/bg/${f}`) : ['/bg/vietnam-courtyard-enriched.png']
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Root domain for Vercel deployment; supports BASE_PATH env override if needed
  base: process.env.BASE_PATH || '/',
  define: {
    __BG_IMAGES__: JSON.stringify(discoverBackgrounds()),
  },
})
