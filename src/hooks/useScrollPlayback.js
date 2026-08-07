import { useEffect, useRef, useState } from 'react'

// Two IntersectionObservers watch the same card element:
// - "reveal" uses a negative bottom rootMargin, so a card only counts as
//   revealed once it's actually crossed into the viewport (not just
//   nearby) — otherwise cards already close to the fold when the section
//   mounts would skip the rise-in animation entirely.
// - "playback" fires once the card is meaningfully on screen and drives
//   play()/pause(); unlike reveal it flips back to false on scroll-out.
export function useScrollPlayback() {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [isRevealed, setIsRevealed] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true)
          revealObserver.unobserve(card)
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0 }
    )

    const playbackObserver = new IntersectionObserver(
      ([entry]) => setIsPlaying(entry.isIntersecting),
      { threshold: 0.35 }
    )

    revealObserver.observe(card)
    playbackObserver.observe(card)

    return () => {
      revealObserver.disconnect()
      playbackObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [isPlaying])

  return { cardRef, videoRef, isRevealed, isPlaying }
}
