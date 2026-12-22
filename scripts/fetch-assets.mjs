/**
 * fetch-assets.mjs — Robust asset pipeline for Abyant portfolio
 *
 * - Downloads Framer images/videos (if IDs listed)
 * - Processes local videos in public/videos/
 * - Creates still thumbnails (WebP preferred, JPEG fallback)
 * - Validates every video with ffprobe before/after
 * - One failure never stops the rest
 * - Detailed end-of-run report + sensible exit code
 */

import { mkdir, writeFile, access, rm, readdir, stat } from 'node:fs/promises'
import { execFile, execFileSync } from 'node:child_process'
import { promisify } from 'node:util'
import { join, basename } from 'node:path'
import { createRequire } from 'node:module'

const execFileAsync = promisify(execFile)
const require = createRequire(import.meta.url)

async function loadSharp() {
  // Prefer dynamic ESM import (works when sharp is a local dependency)
  try {
    return (await import('sharp')).default
  } catch { /* continue */ }
  // Fall back to CJS require (works with global / NODE_PATH installs)
  try {
    return require('sharp')
  } catch { /* continue */ }
  return null
}

// ---------------------------------------------------------------------------
// Resolve ffmpeg / ffprobe binaries
// ---------------------------------------------------------------------------
function resolveBinary(name) {
  // Prefer system binaries (more reliable, already on PATH in most CI/dev envs).
  // Fall back to ffmpeg-static only if system binary is missing.
  try {
    const sys = execFileSync('which', [name], { encoding: 'utf8' }).trim()
    if (sys) return sys
  } catch { /* not on PATH */ }
  if (name === 'ffmpeg') {
    try {
      const staticPath = require('ffmpeg-static')
      // ffmpeg-static exports the path string directly
      if (typeof staticPath === 'string' && staticPath.length > 0) return staticPath
    } catch { /* package not installed */ }
  }
  return name
}

const FFMPEG = resolveBinary('ffmpeg')
const FFPROBE = resolveBinary('ffprobe')

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
const IMG_DIR = 'public/images'
const VID_DIR = 'public/videos'
const MAX_THUMB_WIDTH = 1280
const THUMB_QUALITY = 82
const SEEK_SECONDS = 1

// Framer image IDs → target width
const FRAMER_IMAGES = {
  CEC0DfJIszNH9iKcmP71wbxt8gM: 800,
  pr0Irb6Ov7j671lpMdTzLg5xhM: 200,
  Yhv87BfeY7h318lhFY5QeaYJuTw: 200,
  dPleAFFRPqSmS7Tj7XE2z5Mo2T0: 200,
  vFL0H2I6nnYME6IPxD7Vg10Jltc: 200,
}

// Framer video asset IDs (downloaded & re-encoded)
const FRAMER_VIDEOS = [
  'EEcRXAVo5I7vLjTmfmsFHJHWP4',
  '2xAQX7TkHsJHuxZmohAyO8aWJSU',
  '2lZgFvravpnjvAwT3Cr7dddr7Uc',
]

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const exists = async (p) => {
  try { await access(p); return true } catch { return false }
}

const fileSize = async (p) => {
  try { return (await stat(p)).size } catch { return 0 }
}

async function download(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length === 0) throw new Error(`Empty response from ${url}`)
  return buf
}

async function run(cmd, args, opts = {}) {
  try {
    const { stdout, stderr } = await execFileAsync(cmd, args, {
      maxBuffer: 20 * 1024 * 1024,
      ...opts,
    })
    return { ok: true, stdout: stdout?.toString() || '', stderr: stderr?.toString() || '' }
  } catch (err) {
    return {
      ok: false,
      stdout: err.stdout?.toString() || '',
      stderr: err.stderr?.toString() || err.message || String(err),
      code: err.code,
    }
  }
}

/**
 * Probe a media file. Returns null on failure.
 */
async function probe(filePath) {
  const r = await run(FFPROBE, [
    '-v', 'quiet',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    filePath,
  ])
  if (!r.ok) return null
  try {
    const data = JSON.parse(r.stdout)
    const videoStream = (data.streams || []).find(s => s.codec_type === 'video')
    const audioStream = (data.streams || []).find(s => s.codec_type === 'audio')
    const duration = parseFloat(data.format?.duration || videoStream?.duration || 0)
    const width = videoStream?.width || 0
    const height = videoStream?.height || 0
    const rotate = videoStream?.tags?.rotate
      || videoStream?.side_data_list?.find(d => d.rotation != null)?.rotation
      || 0
    return {
      ok: true,
      duration,
      width,
      height,
      codec: videoStream?.codec_name || 'unknown',
      pixFmt: videoStream?.pix_fmt || '',
      hasAudio: !!audioStream,
      rotate: Number(rotate) || 0,
      size: parseInt(data.format?.size || 0, 10),
      bitrate: parseInt(data.format?.bit_rate || 0, 10),
    }
  } catch {
    return null
  }
}

/**
 * Extract a single still frame → WebP (preferred) or JPEG.
 * Uses PNG intermediate for maximum compatibility, then sharp.
 * Pure-FFmpeg fallbacks if sharp is missing.
 */
async function makeThumbnail(videoPath, outBase) {
  const tmpPng = `${outBase}.tmp.png`
  const webpPath = `${outBase}.webp`
  const jpegPath = `${outBase}.jpg`

  // Skip if a valid thumbnail already exists
  if (await exists(webpPath) && (await fileSize(webpPath)) > 500) {
    return { ok: true, path: webpPath, format: 'webp', skipped: true }
  }
  if (await exists(jpegPath) && (await fileSize(jpegPath)) > 500) {
    return { ok: true, path: jpegPath, format: 'jpeg', skipped: true }
  }

  // 1. Extract single frame to temporary PNG
  let extract = await run(FFMPEG, [
    '-v', 'error',
    '-y',
    '-ss', String(SEEK_SECONDS),
    '-i', videoPath,
    '-frames:v', '1',
    '-vf', `scale='min(${MAX_THUMB_WIDTH},iw)':-2`,
    '-f', 'image2',
    tmpPng,
  ])

  // Retry without pre-seek (short videos / keyframe issues)
  if (!extract.ok || !(await exists(tmpPng)) || (await fileSize(tmpPng)) < 100) {
    extract = await run(FFMPEG, [
      '-v', 'error',
      '-y',
      '-i', videoPath,
      '-ss', '0',
      '-frames:v', '1',
      '-vf', `scale='min(${MAX_THUMB_WIDTH},iw)':-2`,
      '-f', 'image2',
      tmpPng,
    ])
  }

  if (!extract.ok || !(await exists(tmpPng)) || (await fileSize(tmpPng)) < 100) {
    await rm(tmpPng, { force: true }).catch(() => {})

    // Pure-FFmpeg still WebP
    const webpDirect = await run(FFMPEG, [
      '-v', 'error',
      '-y',
      '-ss', String(SEEK_SECONDS),
      '-i', videoPath,
      '-frames:v', '1',
      '-vf', `scale='min(${MAX_THUMB_WIDTH},iw)':-2`,
      '-c:v', 'libwebp',
      '-quality', String(THUMB_QUALITY),
      webpPath,
    ])
    if (webpDirect.ok && (await fileSize(webpPath)) > 500) {
      return { ok: true, path: webpPath, format: 'webp' }
    }

    // Pure-FFmpeg JPEG
    const jpegDirect = await run(FFMPEG, [
      '-v', 'error',
      '-y',
      '-ss', String(SEEK_SECONDS),
      '-i', videoPath,
      '-frames:v', '1',
      '-vf', `scale='min(${MAX_THUMB_WIDTH},iw)':-2`,
      '-q:v', '5',
      jpegPath,
    ])
    if (jpegDirect.ok && (await fileSize(jpegPath)) > 500) {
      return { ok: true, path: jpegPath, format: 'jpeg' }
    }

    return {
      ok: false,
      reason: `Frame extraction failed: ${extract.stderr || webpDirect.stderr || jpegDirect.stderr || 'unknown'}`,
    }
  }

  // 2. PNG → WebP / JPEG via sharp
  try {
    const sharp = await loadSharp()
    if (!sharp) throw new Error('sharp not available')
    try {
      await sharp(tmpPng, { limitInputPixels: false })
        .rotate()
        .webp({ quality: THUMB_QUALITY })
        .toFile(webpPath)
      if ((await fileSize(webpPath)) > 500) {
        await rm(tmpPng, { force: true }).catch(() => {})
        return { ok: true, path: webpPath, format: 'webp' }
      }
    } catch {
      // WebP encode failed – fall through
    }
    await sharp(tmpPng, { limitInputPixels: false })
      .rotate()
      .jpeg({ quality: THUMB_QUALITY, mozjpeg: true })
      .toFile(jpegPath)
    await rm(tmpPng, { force: true }).catch(() => {})
    if ((await fileSize(jpegPath)) > 500) {
      return { ok: true, path: jpegPath, format: 'jpeg' }
    }
    return { ok: false, reason: 'sharp produced empty output' }
  } catch (sharpErr) {
    // sharp missing – convert PNG with FFmpeg
    const webpFromPng = await run(FFMPEG, [
      '-v', 'error', '-y', '-i', tmpPng,
      '-c:v', 'libwebp', '-quality', String(THUMB_QUALITY),
      webpPath,
    ])
    await rm(tmpPng, { force: true }).catch(() => {})
    if (webpFromPng.ok && (await fileSize(webpPath)) > 500) {
      return { ok: true, path: webpPath, format: 'webp' }
    }
    const jpegFromPng = await run(FFMPEG, [
      '-v', 'error', '-y', '-i', tmpPng,
      '-q:v', '5',
      jpegPath,
    ])
    if (jpegFromPng.ok && (await fileSize(jpegPath)) > 500) {
      return { ok: true, path: jpegPath, format: 'jpeg' }
    }
    return {
      ok: false,
      reason: `Thumbnail encode failed (sharp unavailable): ${sharpErr.message}`,
    }
  }
}

// ---------------------------------------------------------------------------
// Report collectors
// ---------------------------------------------------------------------------
const report = {
  images: { success: 0, failed: 0, skipped: 0 },
  videos: { downloaded: 0, valid: 0, invalid: 0, skipped: 0 },
  thumbnails: { webp: 0, jpeg: 0, failed: 0, skipped: 0 },
  failures: [],
}

function fail(file, stage, reason) {
  report.failures.push({ file, stage, reason })
  console.error(`  ✗ [${stage}] ${file}: ${reason}`)
}

function ok(msg) {
  console.log(`  ✓ ${msg}`)
}

// ---------------------------------------------------------------------------
// Image processing
// ---------------------------------------------------------------------------
async function processImages() {
  console.log('\n── Images ──')
  const sharp = await loadSharp()
  if (!sharp) {
    console.error('  sharp not available – image processing skipped (thumbnails will use FFmpeg fallback)')
    return
  }

  for (const [id, width] of Object.entries(FRAMER_IMAGES)) {
    const out = join(IMG_DIR, `${id}.webp`)
    try {
      if (await exists(out) && (await fileSize(out)) > 500) {
        report.images.skipped++
        ok(`${out} (cached)`)
        continue
      }
      const buf = await download(`https://framerusercontent.com/images/${id}.png`)
      await sharp(buf, { limitInputPixels: false })
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: THUMB_QUALITY })
        .toFile(out)
      report.images.success++
      ok(out)
    } catch (e) {
      report.images.failed++
      fail(`${id}.png`, 'image-download', e.message)
    }
  }

  // Optional hero override
  for (const f of [join(IMG_DIR, 'hero.png'), join(IMG_DIR, 'hero.jpg')]) {
    if (await exists(f)) {
      try {
        const target = join(IMG_DIR, 'CEC0DfJIszNH9iKcmP71wbxt8gM.webp')
        await sharp(f).rotate().resize({ width: 800, withoutEnlargement: true }).webp({ quality: THUMB_QUALITY }).toFile(target)
        ok(`hero → ${target}`)
      } catch (e) {
        fail(f, 'hero-convert', e.message)
      }
      break
    }
  }
}

// ---------------------------------------------------------------------------
// Framer video download + re-encode
// ---------------------------------------------------------------------------
async function processFramerVideos() {
  console.log('\n── Framer Videos ──')
  for (const id of FRAMER_VIDEOS) {
    const out = join(VID_DIR, `${id}.mp4`)
    const tmp = join(VID_DIR, `${id}.tmp.mp4`)
    try {
      if (await exists(out) && (await fileSize(out)) > 1000) {
        const info = await probe(out)
        if (info?.ok) {
          report.videos.skipped++
          report.videos.valid++
          ok(`${out} (cached, ${info.codec} ${info.width}x${info.height})`)
          await ensureThumb(out, id)
          continue
        }
      }

      const buf = await download(`https://framerusercontent.com/assets/${id}.mp4`)
      await writeFile(tmp, buf)
      report.videos.downloaded++

      const srcInfo = await probe(tmp)
      if (!srcInfo?.ok) {
        report.videos.invalid++
        fail(id, 'validate-source', 'ffprobe could not read downloaded file')
        await rm(tmp, { force: true }).catch(() => {})
        continue
      }

      const vf = [`scale='min(960,iw)':-2`]
      if (srcInfo.rotate === 90) vf.unshift('transpose=1')
      else if (srcInfo.rotate === 180) vf.unshift('transpose=1,transpose=1')
      else if (srcInfo.rotate === 270 || srcInfo.rotate === -90) vf.unshift('transpose=2')

      const args = [
        '-v', 'error',
        '-y',
        '-i', tmp,
        '-vf', vf.join(','),
        '-c:v', 'libx264',
        '-crf', '28',
        '-preset', 'medium',
        '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart',
      ]
      if (srcInfo.hasAudio) {
        args.push('-c:a', 'aac', '-b:a', '128k')
      } else {
        args.push('-an')
      }
      args.push(out)

      const enc = await run(FFMPEG, args)
      await rm(tmp, { force: true }).catch(() => {})

      if (!enc.ok) {
        report.videos.invalid++
        fail(id, 're-encode', enc.stderr || 'ffmpeg failed')
        await rm(out, { force: true }).catch(() => {})
        continue
      }

      const finalInfo = await probe(out)
      if (!finalInfo?.ok || finalInfo.size < 1000) {
        report.videos.invalid++
        fail(id, 'validate-output', 're-encoded file is invalid or empty')
        await rm(out, { force: true }).catch(() => {})
        continue
      }

      report.videos.valid++
      ok(`${out} (${finalInfo.codec} ${finalInfo.width}x${finalInfo.height}, ${finalInfo.duration.toFixed(1)}s)`)
      await ensureThumb(out, id)
    } catch (e) {
      report.videos.invalid++
      fail(id, 'framer-video', e.message)
      await rm(tmp, { force: true }).catch(() => {})
    }
  }
}

// ---------------------------------------------------------------------------
// Local videos
// ---------------------------------------------------------------------------
async function processLocalVideos() {
  console.log('\n── Local Videos ──')
  if (!(await exists(VID_DIR))) {
    console.log('  (no public/videos directory)')
    return
  }

  const files = (await readdir(VID_DIR))
    .filter(f => /\.(mp4|mov|webm|mkv)$/i.test(f))
    .filter(f => !f.endsWith('.tmp.mp4'))

  if (files.length === 0) {
    console.log('  (no video files found)')
    return
  }

  for (const file of files) {
    const videoPath = join(VID_DIR, file)
    const id = file.replace(/\.(mp4|mov|webm|mkv)$/i, '')

    try {
      const size = await fileSize(videoPath)
      if (size < 1000) {
        report.videos.invalid++
        fail(file, 'validate', `file too small (${size} bytes)`)
        continue
      }

      const info = await probe(videoPath)
      if (!info?.ok) {
        report.videos.invalid++
        fail(file, 'validate', 'ffprobe could not read the file (corrupt or unsupported container)')
        continue
      }

      if (info.duration <= 0 && info.width <= 0) {
        report.videos.invalid++
        fail(file, 'validate', 'no video stream or zero duration detected')
        continue
      }

      report.videos.valid++
      const rot = info.rotate ? ` rot=${info.rotate}` : ''
      ok(`${file} (${info.codec} ${info.width}x${info.height}${rot}, ${info.duration.toFixed(1)}s, ${(size / 1024 / 1024).toFixed(1)} MB)`)

      await ensureThumb(videoPath, id)
    } catch (e) {
      report.videos.invalid++
      fail(file, 'local-video', e.message)
    }
  }
}

async function ensureThumb(videoPath, id) {
  const outBase = join(IMG_DIR, id)
  const result = await makeThumbnail(videoPath, outBase)
  if (result.ok) {
    if (result.skipped) {
      report.thumbnails.skipped++
      ok(`thumb ${result.path} (cached)`)
    } else if (result.format === 'webp') {
      report.thumbnails.webp++
      ok(`thumb ${result.path}`)
    } else {
      report.thumbnails.jpeg++
      ok(`thumb ${result.path} (JPEG fallback)`)
    }
  } else {
    report.thumbnails.failed++
    fail(basename(videoPath), 'thumbnail', result.reason || 'unknown')
  }
}

// ---------------------------------------------------------------------------
// Showreel poster
// ---------------------------------------------------------------------------
async function processShowreel() {
  const showreel = join(VID_DIR, 'showreel.mp4')
  if (await exists(showreel)) {
    console.log('\n── Showreel ──')
    await ensureThumb(showreel, 'showreel')
  }
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
function printReport() {
  console.log('\n' + '═'.repeat(50))
  console.log('ASSET PROCESSING REPORT')
  console.log('═'.repeat(50))
  console.log(`Images:`)
  console.log(`  Success : ${report.images.success}`)
  console.log(`  Skipped : ${report.images.skipped}`)
  console.log(`  Failed  : ${report.images.failed}`)
  console.log(`Videos:`)
  console.log(`  Downloaded : ${report.videos.downloaded}`)
  console.log(`  Valid      : ${report.videos.valid}`)
  console.log(`  Invalid    : ${report.videos.invalid}`)
  console.log(`  Skipped    : ${report.videos.skipped}`)
  console.log(`Thumbnails:`)
  console.log(`  WebP           : ${report.thumbnails.webp}`)
  console.log(`  JPEG fallback  : ${report.thumbnails.jpeg}`)
  console.log(`  Skipped        : ${report.thumbnails.skipped}`)
  console.log(`  Failed         : ${report.thumbnails.failed}`)

  if (report.failures.length) {
    console.log(`\nFailed files:`)
    for (const f of report.failures) {
      console.log(`  - ${f.file}`)
      console.log(`    Stage : ${f.stage}`)
      console.log(`    Reason: ${f.reason}`)
    }
  }

  const hasHardFail = report.videos.invalid > 0 || report.images.failed > 0
  const hasSoftFail = report.thumbnails.failed > 0

  if (hasHardFail) {
    console.log('\nProcess completed with ERRORS.')
  } else if (hasSoftFail) {
    console.log('\nProcess completed with warnings (some thumbnails failed).')
  } else {
    console.log('\nProcess completed successfully.')
  }
  console.log('═'.repeat(50))

  // Exit 1 only for hard failures (missing/invalid assets)
  // Thumbnail-only failures → exit 0 (site still works)
  process.exitCode = hasHardFail ? 1 : 0
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  console.log('Abyant asset pipeline')
  console.log(`ffmpeg  : ${FFMPEG}`)
  console.log(`ffprobe : ${FFPROBE}`)

  await mkdir(IMG_DIR, { recursive: true })
  await mkdir(VID_DIR, { recursive: true })

  // Clean leftover temp files from previous interrupted runs
  if (await exists(VID_DIR)) {
    for (const f of await readdir(VID_DIR)) {
      if (f.endsWith('.tmp.mp4') || f.endsWith('.tmp.png')) {
        await rm(join(VID_DIR, f), { force: true }).catch(() => {})
      }
    }
  }
  if (await exists(IMG_DIR)) {
    for (const f of await readdir(IMG_DIR)) {
      if (f.endsWith('.tmp.png') || f.endsWith('.tmp.webp')) {
        await rm(join(IMG_DIR, f), { force: true }).catch(() => {})
      }
    }
  }

  await processImages()
  await processFramerVideos()
  await processLocalVideos()
  await processShowreel()

  printReport()
}

main().catch(err => {
  console.error('\nFatal unexpected error:', err)
  process.exit(1)
})
