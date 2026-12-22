export const asset = p => import.meta.env.BASE_URL + p
// Tanpa autoplay: video baru diunduh setelah tombol Play ditekan.
export default function Video({ id }) {
  return <video src={asset(`videos/${id}.${typeof __VIDEOS__ !== 'undefined' && __VIDEOS__[id] || 'mp4'}`)} poster={asset(`images/${id}.webp`)} controls playsInline preload="none" />
}
