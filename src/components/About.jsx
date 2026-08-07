// Same tools we used in Hero. useRef gives us a handle on real HTML elements.
// useGSAP makes sure we only run animations after React has put things on screen.
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

// ScrollTrigger doesn't need to be imported here — we already registered it
// once in main.jsx. That one registration works for the whole app.
// Every component can use scroll-triggered animations without re-importing it.
import { personal } from '../constants'

const About = () => {

  // We only need two refs here because we're going to use .children —
  // instead of making a separate ref for every element, we point at
  // the parent div and let GSAP target everything inside it automatically.
  const headingRef = useRef(null)  // wraps the label + heading
  const contentRef = useRef(null)  // wraps the two-column grid

  useGSAP(() => {

    // headingRef.current.children gives us an array of everything
    // directly inside that div: [<p>Who I Am</p>, <h2>About</h2>]
    // GSAP animates them one by one thanks to stagger.
    //
    // stagger: 0.1 means each child waits 0.1s before starting —
    // so the label slides in first, then 0.1s later the heading follows.
    // That little delay is what makes it feel like a cascade instead of
    // everything just appearing at once.
    //
    // scrollTrigger watches the element and fires the animation the moment
    // it scrolls into view — instead of on page load like the Hero.
    // start: 'top 85%' means: fire when the top of the element crosses
    // the line that's 85% down the screen (just barely coming into view).
    gsap.from(headingRef.current.children, {
      opacity: 0,
      y: 30,
      filter: 'blur(6px)',
      duration: 0.7,
      ease: 'power2.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: headingRef.current,
        start: 'top 85%',
      }
    })

    // Same idea for the grid — contentRef.current.children gives us
    // the left column and right column as an array: [leftDiv, rightDiv]
    // stagger: 0.2 means the photo column starts 0.2s after the text column.
    // start: 'top 80%' fires a little later so the grid is more in view
    // before it starts moving — feels more intentional on bigger blocks.
    gsap.from(contentRef.current.children, {
      opacity: 0,
      y: 40,
      filter: 'blur(6px)',
      duration: 0.9,
      ease: 'power2.out',
      stagger: 0.2,
      scrollTrigger: {
        trigger: contentRef.current,
        start: 'top 80%',
      }
    })
  })

  return (
    // py-36 → generous vertical padding so this section doesn't feel cramped
    // bg-charcoal → slightly different from pure black — alternating backgrounds
    // between sections makes it easier to tell where one ends and the next begins
    <section id="about" className="py-36 bg-charcoal">

      {/* max-w-4xl mx-auto → keeps content from stretching too wide on big screens */}
      <div className="max-w-4xl mx-auto px-8 md:px-16">

        {/* The ref goes on the wrapper, not on each element inside.
            GSAP will use .children to find and animate the <p> and <h2> */}
        <div ref={headingRef}>
          <p className="text-accent font-mono text-xs uppercase tracking-widest mb-2">Who I Am</p>
          <h2 className="font-serif text-4xl md:text-5xl text-soft-white mb-16">About</h2>
        </div>

        {/* ref on the grid wrapper so GSAP can target both columns as .children */}
        {/* grid md:grid-cols-2 → single column on mobile, two columns on desktop */}
        {/* gap-20 → large space between the text and photo columns */}
        {/* items-center → vertically centers the two columns with each other */}
        <div ref={contentRef} className="grid md:grid-cols-2 gap-20 items-center">

          {/* Left column — bio text and location */}
          <div>
            <p className="text-soft-white/85 text-lg text-justify leading-relaxed mb-20">
              {personal.bio}
            </p>
            <p className="text-accent font-mono text-xs uppercase tracking-widest mt-6">
              {personal.location}
            </p>
          </div>

          {/* Right column — portrait photo with a decorative offset border */}
          {/* relative is needed so the decorative border can be positioned inside it */}
          <div className="relative overflow-hidden">
            {/* aspect-[3/4] → portrait ratio, taller than wide */}
            {/* grayscale → starts black and white */}
            {/* hover:grayscale-0 → reveals full color on hover — a nice subtle touch */}
            <img
              src={personal.avatar}
              alt={personal.name}
              className="w-full aspect-[3/4] object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
            />

            {/* A pure decoration — no content, just a gold rectangle offset from the photo */}
            {/* -bottom-4 -right-4 → shifted 4 units down and right */}
            {/* -z-10 → behind the photo so it peeks out from the edges */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-accent -z-10" />
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
