import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, readdirSync } from 'node:fs'

// Scan public/videos for available files.
// Map: basename (without extension) → preferred extension.
// Preference order: mp4 > webm > mov > mkv
const videos = {}
const preference = { mp4: 4, webm: 3, mov: 2, mkv: 1 }

if (existsSync('public/videos')) {
  for (const f of readdirSync('public/videos')) {
    const m = f.match(/^(.+)\.(mp4|webm|mov|mkv)$/i)
    if (!m) continue
    const [, name, ext] = m
    const key = name // keeps spaces and special chars intact
    const score = preference[ext.toLowerCase()] || 0
    if (!videos[key] || score > (preference[videos[key]] || 0)) {
      videos[key] = ext.toLowerCase()
    }
  }
}

export default defineConfig({
  define: {
    __VIDEOS__: JSON.stringify(videos),
    __SHOWREEL__: existsSync('public/videos/showreel.mp4'),
  },
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
