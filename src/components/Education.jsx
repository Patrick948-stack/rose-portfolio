import { education } from '../constants'

const Education = () => {
  return (
    <section id="education" className="py-36">
      <div className="max-w-4xl mx-auto px-8 md:px-16">
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-2">Academic Background</p>
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-20">Education</h2>

        <div className="space-y-0">
          {education.map((edu, index) => (

            // grid-cols-[180px_1fr] → left column is exactly 180px wide, right takes the rest
            // This is called a "definition list" layout — common in editorial portfolios
            // last:border-0 → removes the bottom border on the very last item
            <div
              key={index}
              className="grid md:grid-cols-[180px_1fr] gap-10 border-b border-gray-800 py-16 last:border-0"
            >
              {/* Left: year and location */}
              <div>
                <p className="text-amber-400 text-sm">{edu.years}</p>
                <p className="text-gray-600 text-xs mt-1">{edu.location}</p>
              </div>

              {/* Right: school details */}
              <div>
                <h3 className="font-serif text-xl text-white mb-2">{edu.institution}</h3>
                <p className="text-gray-400 text-sm mb-4">{edu.degree}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{edu.details}</p>

                {/* edu.link && (...) → only renders the link if a link exists */}
                {/* This is called "conditional rendering" — nothing shows if link is null */}
                {edu.link && (
                  <a
                    href={edu.link}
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

export default Education