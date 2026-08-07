// Heading still uses the GSAP stagger pattern shared with other sections.
// Card entrance is no longer GSAP-driven — each VideoCard reveals itself via
// useScrollPlayback's IntersectionObserver (blur/scale/opacity in CSS),
// since that same observer also has to drive autoplay/pause.
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

import { works } from '../constants'
import VideoCard from './VideoCard'

const Work = () => {

  const headingRef = useRef(null)

  useGSAP(() => {
    gsap.from(headingRef.current.children, {
      opacity: 0,
      y: 30,
      filter: 'blur(6px)',
      duration: 0.7,
      ease: 'power2.out',
      stagger: 0.1,
      scrollTrigger: { trigger: headingRef.current, start: 'top 85%' }
    })
  })

  return (
    <section id="work" className="py-36">
      <div className="max-w-6xl mx-auto px-8 md:px-16">

        <div ref={headingRef}>
          <p className="text-accent font-mono text-xs uppercase tracking-widest mb-2">Portfolio</p>
          <h2 className="font-serif text-4xl md:text-5xl animated-gradient bg-clip-text mb-20">Work</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {works.map((item) => (
            <VideoCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
