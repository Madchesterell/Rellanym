import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'
export default defineConfig({ define: { __SHOWREEL__: existsSync('public/videos/showreel.mp4') }, base: process.env.BASE_PATH || '/', plugins: [react()] })
