// useRef — creates a "pointer" we can attach to a real HTML element.
// React controls the DOM, so we can't use document.querySelector().
// useRef is how we hand a specific element to GSAP to animate.
import { useRef } from 'react'

// useGSAP — runs animation code AFTER React has put elements on screen.
// If we tried to animate before the elements exist, it would crash.
// It also cleans up animations automatically when the component unmounts.
import { useGSAP } from '@gsap/react'

// gsap — the animation engine itself.
// gsap.timeline() lets us chain animations into a controlled sequence.
import { gsap } from 'gsap'

import { personal } from '../constants'

const Hero = () => {

  // ── REFS ──────────────────────────────────────────────────────────────────
  // One ref per element we want to animate.
  // Each starts as null. React fills them in once the component renders.
  // After render, ref.current = the actual HTML element, ready for GSAP.
  // ──────────────────────────────────────────────────────────────────────────
  const locationRef = useRef(null)
  const nameRef     = useRef(null)
  const lineRef     = useRef(null)
  const titleRef    = useRef(null)
  const taglineRef  = useRef(null)
  const buttonRef   = useRef(null)

  // ── ANIMATIONS ────────────────────────────────────────────────────────────
  // useGSAP waits until React has rendered the component, then runs this.
  // gsap.timeline() creates a sequence. Animations play one after another
  // unless you use the position argument ('-=0.2') to overlap them.
  // { delay: 0.4 } = wait 0.4s after the page loads before starting.
  // ──────────────────────────────────────────────────────────────────────────
  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.4 })

    // .from() means: start FROM these values, animate TO the element's natural position.
    // opacity: 0 = starts invisible. y: 20 = starts 20px below its real spot.
    // duration: how long the animation takes (in seconds).
    // ease: 'power2.out' = starts fast, decelerates at the end (feels natural).
    tl.from(locationRef.current, {
      opacity: 0, y: 20, duration: 0.6, ease: 'power2.out'
    })

    // '-=0.2' = start this 0.2s BEFORE the previous animation finishes.
    // Overlapping animations feel more fluid than a strict one-after-another sequence.
    .from(nameRef.current, {
      opacity: 0, y: 40, duration: 0.9, ease: 'power2.out'
    }, '-=0.2')

    // scaleX: 0 → the line grows from 0 width to full width.
    // transformOrigin: 'left center' → it grows outward from the left side.
    .from(lineRef.current, {
      scaleX: 0, duration: 0.5, ease: 'power2.out',
      transformOrigin: 'left center'
    }, '-=0.3')

    .from(titleRef.current, {
      opacity: 0, y: 20, duration: 0.6, ease: 'power2.out'
    }, '-=0.2')

    .from(taglineRef.current, {
      opacity: 0, y: 20, duration: 0.6, ease: 'power2.out'
    }, '-=0.3')

    .from(buttonRef.current, {
      opacity: 0, y: 20, duration: 0.6, ease: 'power2.out'
    }, '-=0.3')
  })

  return (
    // min-h-screen → this section is at least as tall as the browser window
    // relative     → required so the absolute children know what to position against
    // flex items-center → vertically centers the text content
    <section id="hero" className="relative min-h-screen flex items-center">

      {/* ---- BACKGROUND LAYER ---- */}
      {/* absolute inset-0 → stretches to cover the entire section (top/right/bottom/left = 0) */}
      <div className="absolute inset-0">

        {/* Your photo fills the entire background */}
        {/* object-cover → image fills the box without stretching (like background-size: cover) */}
        {/* object-top   → keeps the top of the image in frame (your face stays visible) */}
        <img
          src={personal.avatar}
          alt={personal.name}
          className="w-full h-full object-cover object-top"
        />

        {/* This div has no content — it's purely a color overlay on top of the photo */}
        {/* bg-gradient-to-r → gradient goes left → right */}
        {/* from-black       → starts as solid black on the left */}
        {/* via-black/75     → middle is 75% black */}
        {/* to-black/10      → right side is nearly transparent (photo shows through) */}
        {/* This is how we make text readable over a photo without hiding the photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/10" />
      </div>

      {/* ---- TEXT CONTENT LAYER ---- */}
      {/* relative z-10 → sits on top of the background layer */}
      {/* px-8 md:px-20 lg:px-28 → padding grows as screen gets bigger */}
      {/* max-w-2xl → limits text width so it doesn't stretch across the whole screen */}
      <div className="relative z-10 px-8 md:px-20 lg:px-28 max-w-2xl">

        {/* ref={locationRef} tells React: "attach my locationRef pointer to this element" */}
        {/* After render, locationRef.current === this <p> tag — GSAP can now animate it */}
        <p ref={locationRef} className="text-accent font-mono text-xs uppercase tracking-widest mb-6">
          {personal.location}
        </p>

        {/* Your name — large editorial serif font */}
        {/* text-5xl md:text-7xl → size 5xl on mobile, 7xl on desktop */}
        {/* leading-tight → reduces line height so multi-line name looks intentional */}
        {/* animated-gradient + bg-clip-text → the red gradient sweeps through
            the letters themselves instead of filling a solid color */}
        <h1 ref={nameRef} className="animated-gradient bg-clip-text font-serif text-5xl md:text-7xl leading-tight mb-14">
          {personal.name}
        </h1>

        {/* Decorative gold line — this is a design element, not text */}
        {/* w-16 h-px → 16 units wide, 1 pixel tall */}
        {/* bg-accent → filled with gold color */}
        {/* GSAP animates this with scaleX: 0 → 1 so it draws itself left to right */}
        <div ref={lineRef} className="w-16 h-px bg-accent mb-10" />

        <h2 ref={titleRef} className="text-xl md:text-2xl text-soft-white/85 font-light mb-8">
          {personal.title}
        </h2>

        <p ref={taglineRef} className="text-soft-white/60 text-base md:text-lg leading-relaxed mb-12 max-w-lg">
          {personal.tagline}
        </p>

        {/* Button — styled with a border, not a filled background */}
        {/* hover:bg-accent hover:text-black → on hover: fills gold, text goes black */}
        {/* This is called a "ghost button" — common in editorial design */}
        <a
          ref={buttonRef}
          href="#work"
          className="inline-block px-8 py-3 border border-accent text-accent font-mono text-xs uppercase tracking-widest hover:bg-accent hover:text-black transition-all duration-300"
        >
          See My Work
        </a>
      </div>
    </section>
  )
}

export default Hero
