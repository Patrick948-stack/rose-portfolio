// Same animation pattern as every other section.
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

import { skills } from '../constants'

const Skills = () => {

  const headingRef = useRef(null)
  const gridRef    = useRef(null)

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

    // gridRef.current.children = each skill category group (one per .map() entry)
    // They stagger in column by column, left to right, as you scroll down.
    gsap.from(gridRef.current.children, {
      opacity: 0,
      y: 40,
      filter: 'blur(6px)',
      duration: 0.7,
      ease: 'power2.out',
      stagger: 0.1,
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%' }
    })
  })

  return (
    <section id="skills" className="py-36 bg-charcoal">
      <div className="max-w-4xl mx-auto px-8 md:px-16">

        <div ref={headingRef}>
          <p className="text-accent font-mono text-xs uppercase tracking-widest mb-2">What I Do</p>
          <h2 className="font-serif text-4xl md:text-5xl text-soft-white mb-20">Skills</h2>
        </div>

        {/* ref on the grid wrapper — each skill group div becomes a child GSAP can stagger */}
        {/* lg:grid-cols-3 → 3 columns on large screens, 2 on medium, 1 on mobile */}
        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">
          {skills.map((group, index) => (
            <div key={index}>
              {/* Category heading — gold, tiny, all caps, with a separator line below */}
              <h3 className="text-accent font-mono text-xs uppercase tracking-widest mb-6 pb-3 border-b border-accent/20">
                {group.category}
              </h3>
              {/* Chips instead of a plain bulleted list — flex-wrap lets them
                  fill the column's width instead of stacking one per line */}
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill, i) => (
                  <li
                    key={i}
                    className="text-secondary text-xs px-3 py-1.5 rounded-full border border-accent/20 hover:border-accent hover:text-soft-white transition-colors duration-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
