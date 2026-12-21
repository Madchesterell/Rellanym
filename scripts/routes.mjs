// Salin index.html per rute agar refresh di GitHub Pages tidak 404.
import { mkdirSync, copyFileSync } from 'node:fs'
import { projects } from '../src/data/projects.js'
for (const r of ['about','experience','page','page-2','projects','contact', ...projects.map(p => p.slug)]) {
  mkdirSync(`dist/${r}`, { recursive: true }); copyFileSync('dist/index.html', `dist/${r}/index.html`)
}
copyFileSync('dist/index.html', 'dist/404.html')
