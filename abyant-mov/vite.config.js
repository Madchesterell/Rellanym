import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, readdirSync } from 'node:fs'
// Video lokal: nama -> ekstensi (.mp4 atau .mov). Jika dua-duanya ada, .mp4 dipakai.
const videos = {}
for (const ext of ['mov', 'mp4']) if (existsSync('public/videos')) for (const f of readdirSync('public/videos')) if (f.endsWith('.' + ext)) videos[f.slice(0, -ext.length - 1)] = ext
export default defineConfig({ define: { __VIDEOS__: JSON.stringify(videos), __SHOWREEL__: existsSync('public/videos/showreel.mp4') }, base: process.env.BASE_PATH || '/', plugins: [react()] })
