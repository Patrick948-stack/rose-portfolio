import { experiences } from '../constants'

const Experience = () => {
  return (
    <section id="experience" className="py-36 bg-gray-950">
      <div className="max-w-4xl mx-auto px-8 md:px-16">
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-2">What I've Done</p>
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-20">Experience</h2>

        <div className="space-y-0">
          {experiences.map((item) => (
            <div
              key={item.id}
              className="grid md:grid-cols-[180px_1fr] gap-10 border-b border-gray-800 py-16 last:border-0"
            >
              {/* Left: period, category, location */}
              <div>
                <p className="text-amber-400 text-sm">{item.period}</p>
                <p className="text-amber-400 text-xs uppercase tracking-widest mt-2 opacity-60">{item.category}</p>
                <p className="text-gray-600 text-xs mt-1">{item.location}</p>
              </div>

              {/* Right: role, organisation, description, link */}
              <div>
                <h3 className="font-serif text-xl text-white mb-2">{item.role}</h3>
                <p className="text-gray-400 text-sm mb-5">{item.organization}</p>
                <ul className="space-y-2 mb-6 marker:text-amber-400 list-disc list-inside">
                  {item.description.split('. ').filter(s => s.trim()).map((sentence, i) => (
                    <li key={i} className="text-gray-500 text-sm leading-relaxed">
                      {sentence.replace(/\.$/, '')}
                    </li>
                  ))}
                </ul>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-amber-400 text-xs uppercase tracking-widest hover:text-white transition-colors"
                  >
                    Visit Website →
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

export default Experience
