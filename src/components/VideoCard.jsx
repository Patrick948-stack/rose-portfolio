import { useEffect, useRef, useState } from 'react'
import { useScrollPlayback } from '../hooks/useScrollPlayback'
import { getVideoSource } from '../utils/videoSource'

// Layout: the media itself is the "card" (rounded, full-bleed, glow ring on
// hover) — category/year/title/description live below it in normal flow,
// matching the reference (mockup card up top, meta block underneath) rather
// than everything crammed inside one bordered box.
//
// Expand uses a CSS lightbox (fixed overlay + scale/blur transition) rather
// than the native Fullscreen API — requestFullscreen() snaps instantly with
// no cross-browser transition control, which fights the "grow slowly, blur
// the background as it grows" requirement.
//
// item.video accepts either a local file path (/videos/foo.mp4) or any
// YouTube URL — getVideoSource() tells us which, and rendering branches
// from there. YouTube cards never touch videoRef (the scroll-playback hook
// no-ops its play()/pause() calls when videoRef is empty); instead an
// iframe is mounted/unmounted as the card enters/leaves view, which is
// also how it "pauses" — cheaper than keeping a hidden iframe alive.
const VideoCard = ({ item }) => {
  const { cardRef, videoRef, isRevealed, isPlaying } = useScrollPlayback()
  const overlayVideoRef = useRef(null)
  const iframeRef = useRef(null)

  const source = getVideoSource(item.video)

  const [isMuted, setIsMuted] = useState(true)
  const [isExpanded, setIsExpanded] = useState(false)
  const [isOverlayOpen, setIsOverlayOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (source?.type !== 'file') return
    const video = videoRef.current
    if (!video) return
    const onTimeUpdate = () => {
      if (video.duration) setProgress((video.currentTime / video.duration) * 100)
    }
    video.addEventListener('timeupdate', onTimeUpdate)
    return () => video.removeEventListener('timeupdate', onTimeUpdate)
  }, [videoRef, source?.type])

  useEffect(() => {
    if (source?.type !== 'file') return
    if (videoRef.current) videoRef.current.muted = isMuted
  }, [isMuted, videoRef, source?.type])

  // Pause the inline video while the lightbox is open; resume it on close
  // only if the card is still in view (isPlaying). No-op for YouTube cards
  // (videoRef stays empty) — their inline iframe already unmounts below.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (isExpanded) {
      video.pause()
    } else if (isPlaying) {
      video.play().catch(() => {})
    }
  }, [isExpanded, isPlaying, videoRef])

  // YouTube: tell the already-playing iframe to match isMuted whenever it
  // (re)mounts or the user toggles mute, via the postMessage command API.
  useEffect(() => {
    if (source?.type !== 'youtube' || !isPlaying) return
    const win = iframeRef.current?.contentWindow
    if (!win) return
    win.postMessage(
      JSON.stringify({ event: 'command', func: isMuted ? 'mute' : 'unMute', args: [] }),
      '*'
    )
  }, [isMuted, isPlaying, source?.type])

  useEffect(() => {
    if (!isExpanded) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeExpanded()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded])

  const openExpanded = () => {
    setIsExpanded(true)
    // Mount closed, then flip to "open" a frame later so the transition runs.
    requestAnimationFrame(() => requestAnimationFrame(() => setIsOverlayOpen(true)))
  }

  const closeExpanded = () => {
    setIsOverlayOpen(false)
    setTimeout(() => setIsExpanded(false), 500)
  }

  const handleOverlayVideoMount = (node) => {
    overlayVideoRef.current = node
    if (node && videoRef.current) {
      node.currentTime = videoRef.current.currentTime
      node.muted = isMuted
      node.play().catch(() => {})
    }
  }

  const toggleMute = (e) => {
    e?.stopPropagation()
    setIsMuted((m) => !m)
  }

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-1000 ease-out ${
        isRevealed
          ? 'opacity-100 blur-none translate-y-0'
          : 'opacity-0 blur-md translate-y-16'
      }`}
    >
      {source && (
        <div
          className="card-glow group relative w-full aspect-video mb-6 rounded-2xl bg-charcoal border border-accent/20 overflow-hidden cursor-pointer"
          onClick={toggleMute}
        >
          {source.type === 'file' ? (
            <video
              ref={videoRef}
              src={source.src}
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
          ) : isPlaying ? (
            <iframe
              ref={iframeRef}
              src={`https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${source.id}&playsinline=1&modestbranding=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
              title={item.title}
              className="w-full h-full pointer-events-none"
              allow="autoplay; encrypted-media"
            />
          ) : (
            <img
              src={`https://img.youtube.com/vi/${source.id}/hqdefault.jpg`}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          )}

          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute inset-0 bg-black/10" />

            {source.type === 'file' && (
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10">
                <div className="h-full bg-accent" style={{ width: `${progress}%` }} />
              </div>
            )}

            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-black/60 text-soft-white hover:text-accent transition-colors"
              >
                {isMuted ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H3v6h3l5 4V5Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m17 9 4 6m0-6-4 6" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H3v6h3l5 4V5Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  openExpanded()
                }}
                aria-label="Expand video"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-black/60 text-soft-white hover:text-accent transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-3">
        <span className="text-accent font-mono text-[11px] uppercase tracking-widest">{item.category}</span>
        <span className="text-secondary/70 font-mono text-[11px]">{item.year}</span>
      </div>

      <h3 className="font-serif font-semibold text-2xl text-soft-white mb-2">
        {item.title}
      </h3>
      <p className="text-secondary/70 text-xs mb-3">{item.publication}</p>
      <p className="text-soft-white/60 text-sm leading-relaxed mb-4">{item.description}</p>

      {item.link && (
        <a
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="text-accent font-mono text-xs uppercase tracking-widest hover:text-soft-white transition-colors"
        >
          View Project →
        </a>
      )}

      {isExpanded && source && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-16 transition-all duration-500 ease-out ${
            isOverlayOpen ? 'bg-black/90 backdrop-blur-xl' : 'bg-black/0 backdrop-blur-none'
          }`}
          onClick={closeExpanded}
        >
          <div
            className={`relative w-full max-w-6xl aspect-video transition-all duration-500 ease-out ${
              isOverlayOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {source.type === 'file' ? (
              <video
                ref={handleOverlayVideoMount}
                src={source.src}
                playsInline
                loop
                controls
                className="w-full h-full object-contain bg-black rounded-2xl"
              />
            ) : (
              // Restarts from the beginning rather than picking up the inline
              // embed's position — reading currentTime back from a YouTube
              // iframe needs the async postMessage API, not worth the extra
              // wiring for a lightbox open.
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=1&playsinline=1&modestbranding=1&rel=0`}
                title={item.title}
                className="w-full h-full bg-black rounded-2xl"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
            )}
            <button
              type="button"
              onClick={closeExpanded}
              aria-label="Close"
              className="absolute -top-10 right-0 flex items-center gap-2 text-secondary hover:text-accent font-mono text-xs uppercase tracking-widest transition-colors"
            >
              Close
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoCard
