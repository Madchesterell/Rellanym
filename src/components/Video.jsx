export const asset = p => import.meta.env.BASE_URL + p
export default function Video({ id }) {
  return <video src={asset(`videos/${id}.mp4`)} controls playsInline preload="metadata" />
}
