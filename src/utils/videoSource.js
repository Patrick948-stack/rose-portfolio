// Lets constants/index.js `video` field be either a local file path
// (/videos/foo.mp4) or any YouTube URL (watch, youtu.be, embed, shorts) —
// VideoCard branches on the result instead of needing a separate field.
const YOUTUBE_PATTERN = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/

export function getVideoSource(video) {
  if (!video) return null

  const match = video.match(YOUTUBE_PATTERN)
  if (match) {
    return { type: 'youtube', id: match[1] }
  }

  return { type: 'file', src: video }
}
