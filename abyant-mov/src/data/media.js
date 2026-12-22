// Video lokal: public/videos/<nama>.mp4 atau .mov. Yang belum diunggah otomatis disembunyikan.
export const videosOf = m => (m?.videos ? m.videos.filter(v => v in __VIDEOS__) : m?.video ? [m.video] : [])
