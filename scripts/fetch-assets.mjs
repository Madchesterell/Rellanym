// Mengunduh aset asli dari Framer ke public/. Nama lokal = ID asli.
import { mkdir, writeFile, access } from 'node:fs/promises'
const img = ['CEC0DfJIszNH9iKcmP71wbxt8gM','pr0Irb6Ov7j671lpMdTzLg5xhM','Yhv87BfeY7h318lhFY5QeaYJuTw','dPleAFFRPqSmS7Tj7XE2z5Mo2T0','vFL0H2I6nnYME6IPxD7Vg10Jltc']
const vid = ['EEcRXAVo5I7vLjTmfmsFHJHWP4','2xAQX7TkHsJHuxZmohAyO8aWJSU','2lZgFvravpnjvAwT3Cr7dddr7Uc']
const list = [...img.map(i => [`images/${i}.png`, `images/${i}.png`]), ...vid.map(v => [`videos/${v}.mp4`, `assets/${v}.mp4`])]
for (const [out, src] of list) {
  const file = `public/${out}`
  try { await access(file); continue } catch {}
  const res = await fetch(`https://framerusercontent.com/${src}`)
  if (!res.ok) { console.error('GAGAL', src, res.status); process.exitCode = 1; continue }
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  await writeFile(file, Buffer.from(await res.arrayBuffer()))
  console.log('OK', file)
}
