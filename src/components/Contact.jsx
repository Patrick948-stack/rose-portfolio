// NEW CONCEPT: useState — managing form input values
// useRef + useGSAP for the scroll animation (same pattern as every section).
import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

import { personal, socials } from '../constants'

const Contact = () => {

  // NEW CONCEPT: useState
  // useState creates a piece of "state" — a value React watches.
  // When state changes, React re-renders only the affected part of the page.
  //
  // const [value, setValue] = useState(initialValue)
  //   - value       → the current data (what you READ)
  //   - setValue     → the function that UPDATES it
  //   - initialValue → what it starts as
  //
  // Here we store the three form fields as one object.
  const [formData, setFormData] = useState({
    name:    '',
    email:   '',
    message: '',
  })

  // A second piece of state to show a confirmation message after sending.
  const [sent, setSent] = useState(false)

  const contentRef = useRef(null)

  useGSAP(() => {
    gsap.from(contentRef.current.children, {
      opacity: 0,
      y: 40,
      filter: 'blur(6px)',
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.15,
      scrollTrigger: { trigger: contentRef.current, start: 'top 80%' }
    })
  })

  // handleChange runs every time the user types in any field.
  // e.target.name  → the "name" attribute on the input (e.g. "email")
  // e.target.value → what the user just typed
  // The spread operator "...formData" copies all existing fields,
  // then we overwrite just the one that changed.
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // handleSubmit runs when the form is submitted.
  // e.preventDefault() stops the browser from refreshing the page (default form behaviour).
  // Then we build a mailto: link — this opens the visitor's email client
  // with the recipient, subject, and message already filled in.
  // encodeURIComponent() makes the text URL-safe (spaces become %20, etc.)
  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, email, message } = formData
    const subject = encodeURIComponent(`Message from ${name}`)
    const body    = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="py-36">
      <div className="max-w-4xl mx-auto px-8 md:px-16">

        {/* contentRef wraps everything so GSAP can stagger each child block */}
        <div ref={contentRef}>

          {/* Heading block */}
          <div className="mb-16">
            <p className="text-accent font-mono text-xs uppercase tracking-widest mb-2">Say Hello</p>
            <h2 className="font-serif text-4xl md:text-5xl text-soft-white mb-6">Get in Touch</h2>
            <p className="text-soft-white/60 text-lg leading-relaxed max-w-xl">
              Whether it's a story pitch, collaboration, or just a conversation — feel free to reach out.
            </p>
          </div>

          {/* Contact form — styled as a bordered box matching the Work card design */}
          {/* The box is just a div with a border, padding, and background */}
          <form
            onSubmit={handleSubmit}
            className="border border-accent/20 rounded-2xl p-10 mb-16 space-y-6"
          >
            {/* Two-column row: name + email */}
            <div className="grid md:grid-cols-2 gap-6">

              {/* Each field: label on top, input below */}
              {/* "name" attribute on <input> must match the key in formData */}
              {/* This is what e.target.name reads in handleChange */}
              <div>
                <label className="text-accent font-mono text-xs uppercase tracking-widest block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-accent/30 focus:border-accent outline-none py-2 text-soft-white/85 text-sm transition-colors placeholder:text-secondary/40"
                />
              </div>

              <div>
                <label className="text-accent font-mono text-xs uppercase tracking-widest block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b border-accent/30 focus:border-accent outline-none py-2 text-soft-white/85 text-sm transition-colors placeholder:text-secondary/40"
                />
              </div>
            </div>

            {/* Message textarea */}
            <div>
              <label className="text-accent font-mono text-xs uppercase tracking-widest block mb-2">
                Message
              </label>
              {/* rows={5} → sets the visible height of the textarea */}
              {/* resize-none → removes the browser's default resize handle (looks cleaner) */}
              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="What's on your mind?"
                className="w-full bg-transparent border-b border-accent/30 focus:border-accent outline-none py-2 text-soft-white/85 text-sm transition-colors resize-none placeholder:text-secondary/40"
              />
            </div>

            {/* Submit button + confirmation message */}
            <div className="flex items-center gap-6 pt-2">
              <button
                type="submit"
                className="px-8 py-3 border border-accent text-accent font-mono text-xs uppercase tracking-widest hover:bg-accent hover:text-black transition-all duration-300"
              >
                Send Message
              </button>

              {/* Only visible after the form is submitted — same conditional pattern as edu/work links */}
              {sent && (
                <p className="text-secondary/60 font-mono text-xs uppercase tracking-widest">
                  Opening your email client...
                </p>
              )}
            </div>
          </form>

          {/* Direct email link */}
          <a
            href={`mailto:${personal.email}`}
            className="inline-block text-accent font-serif text-xl md:text-2xl hover:text-soft-white transition-colors duration-300 border-b border-accent hover:border-soft-white pb-1 mb-16"
          >
            {personal.email}
          </a>

          {/* Social links */}
          <div>
            <p className="text-secondary/70 font-mono text-xs uppercase tracking-widest mb-4">Find me on</p>
            <div className="flex gap-8">
              <a href={socials.linkedin} target="_blank" rel="noreferrer"
                className="text-secondary font-mono text-sm uppercase tracking-widest hover:text-accent transition-colors">
                LinkedIn
              </a>
              <a href={socials.instagram} target="_blank" rel="noreferrer"
                className="text-secondary font-mono text-sm uppercase tracking-widest hover:text-accent transition-colors">
                Instagram
              </a>
              <a href={socials.tiktok} target="_blank" rel="noreferrer"
                className="text-secondary font-mono text-sm uppercase tracking-widest hover:text-accent transition-colors">
                TikTok
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
