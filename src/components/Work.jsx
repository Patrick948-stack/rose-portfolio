import { works } from '../constants'

const Work = () => {
  return (
    <section id="work" className="py-36">
      <div className="max-w-4xl mx-auto px-8 md:px-16">
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-2">Portfolio</p>
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-20">Work</h2>

        <div className="grid md:grid-cols-2 gap-16">
          {works.map((item) => (
            <div key={item.id}>
              {/* Video player — controls lets user play/pause, muted avoids autoplay audio issues */}
              <video
                src={item.video}
                controls
                muted
                preload="metadata"
                className="w-full aspect-video object-cover rounded-sm bg-gray-900"
              />

              <div className="mt-6">
                <p className="text-amber-400 text-xs uppercase tracking-widest mb-3">
                  {item.category} &middot; {item.publication} &middot; {item.year}
                </p>
                <h3 className="font-serif text-xl text-white mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{item.description}</p>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-amber-400 text-xs uppercase tracking-widest hover:text-white transition-colors"
                  >
                    View Project →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
