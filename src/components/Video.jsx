export const asset = p => import.meta.env.BASE_URL + p

/**
 * Video player – downloads only after user presses Play (preload="none").
 * Poster: prefers .webp, falls back to .jpg if the WebP was never generated.
 * Extension comes from __VIDEOS__ (vite.config scan of public/videos).
 */
export default function Video({ id }) {
  const ext = (typeof __VIDEOS__ !== 'undefined' && __VIDEOS__[id]) || 'mp4'
  const src = asset(`videos/${id}.${ext}`)
  // Poster may be webp or jpg depending on thumbnail pipeline success
  const posterWebp = asset(`images/${id}.webp`)
  const posterJpg = asset(`images/${id}.jpg`)

  return (
    <video
      src={src}
      poster={posterWebp}
      controls
      playsInline
      preload="none"
      onError={(e) => {
        // If webp poster 404s the browser may still show a broken icon;
        // swap to jpg once if available (best-effort, non-blocking).
        const v = e.currentTarget
        if (v.poster === posterWebp) {
          v.poster = posterJpg
        }
      }}
    />
  )
}
