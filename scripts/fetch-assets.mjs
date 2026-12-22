
// Unduh aset Framer lalu perkecil: gambar ke WebP, video ke H.264 960px.
import { mkdir, writeFile, access, rm, readdir } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import sharp from 'sharp'
import ffmpeg from 'ffmpeg-static'

const img = {
  CEC0DfJIszNH9iKcmP71wbxt8gM: 800,
  pr0Irb6Ov7j671lpMdTzLg5xhM: 200,
  Yhv87BfeY7h318lhFY5QeaYJuTw: 200,
  dPleAFFRPqSmS7Tj7XE2z5Mo2T0: 200,
  vFL0H2I6nnYME6IPxD7Vg10Jltc: 200
}

const vid = [
  'EEcRXAVo5I7vLjTmfmsFHJHWP4',
  '2xAQX7TkHsJHuxZmohAyO8aWJSU',
  '2lZgFvravpnjvAwT3Cr7dddr7Uc'
]

const exists = f => access(f).then(() => true, () => false)

async function get(path) {
  const res = await fetch(`https://framerusercontent.com/${path}`)
  if (!res.ok) throw new Error(`${path} ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

function createPoster(input, output) {
  execFileSync(ffmpeg, [
    '-v', 'error',
    '-y',
    '-ss', '0',
    '-i', input,
    '-frames:v', '1',
    '-an',
    '-vf', "scale='min(1280,iw)':-2",
    '-c:v', 'libwebp',
    output
  ])
}

await mkdir('public/images', { recursive: true })
await mkdir('public/videos', { recursive: true })

// Unduh dan optimalkan gambar.
for (const [id, width] of Object.entries(img)) {
  const out = `public/images/${id}.webp`

  if (await exists(out)) continue

  await sharp(await get(`images/${id}.png`), {
    limitInputPixels: false
  })
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out)

  console.log('OK', out)
}

// Unduh dan optimalkan video.
for (const id of vid) {
  const out = `public/videos/${id}.mp4`
  const tmp = `${id}.tmp.mp4`

  if (await exists(out)) continue

  await writeFile(tmp, await get(`assets/${id}.mp4`))

  execFileSync(ffmpeg, [
    '-v', 'error',
    '-y',
    '-i', tmp,
    '-vf', "scale='min(960,iw)':-2",
    '-c:v', 'libx264',
    '-crf', '28',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-movflags', '+faststart',
    out
  ])

  createPoster(out, `public/images/${id}.webp`)

  await rm(tmp)

  console.log('OK', out)
}

// Gambar Beranda sendiri: taruh public/images/hero.png atau hero.jpg.
for (const f of ['public/images/hero.png', 'public/images/hero.jpg']) {
  if (await exists(f)) {
    await sharp(f)
      .rotate()
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile('public/images/CEC0DfJIszNH9iKcmP71wbxt8gM.webp')

    break
  }
}

// Poster showreel dibuat otomatis dari public/videos/showreel.mp4.
if (await exists('public/videos/showreel.mp4')) {
  createPoster(
    'public/videos/showreel.mp4',
    'public/images/showreel.webp'
  )
}

// Poster untuk semua video lokal (public/videos/*.mp4).
const videos = await readdir('public/videos')

for (const f of videos.filter(f => /\.(mp4|mov)$/i.test(f))) {
  const input = `public/videos/${f}`
  const output = `public/images/${f.replace(/\.(mp4|mov)$/i, '')}.webp`

  createPoster(input, output)

  console.log('POSTER OK', output)
}

console.log('Semua aset berhasil diproses.')
