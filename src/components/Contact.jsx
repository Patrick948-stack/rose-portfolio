import { personal, socials } from '../constants'

const Contact = () => {
  return (
    <section id="contact" className="py-36">
      <div className="max-w-4xl mx-auto px-8 md:px-16">
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-2">Say Hello</p>
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-8">Get in Touch</h2>

        <p className="text-gray-400 text-lg leading-relaxed mb-16 max-w-xl">
          Whether it's a story pitch, collaboration, or just a conversation — feel free to reach out.
        </p>

        {/* Primary email CTA */}
        <a
          href={`mailto:${personal.email}`}
          className="inline-block text-amber-400 font-serif text-2xl md:text-3xl hover:text-white transition-colors duration-300 border-b border-amber-400 hover:border-white pb-1 mb-20"
        >
          {personal.email}
        </a>

        {/* Social links */}
        <div>
          <p className="text-gray-600 text-xs uppercase tracking-widest mb-4">Find me on</p>
          <div className="flex gap-8">
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 text-sm uppercase tracking-widest hover:text-amber-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 text-sm uppercase tracking-widest hover:text-amber-400 transition-colors"
            >
              Instagram
            </a>
            <a
              href={socials.tiktok}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 text-sm uppercase tracking-widest hover:text-amber-400 transition-colors"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
