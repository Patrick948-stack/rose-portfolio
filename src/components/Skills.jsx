import { skills } from '../constants'

const Skills = () => {
  return (
    <section id="skills" className="py-36 bg-gray-950">
      <div className="max-w-4xl mx-auto px-8 md:px-16">
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-2">What I Do</p>
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-20">Skills</h2>

        {/* lg:grid-cols-3 → 3 columns on large screens, 2 on medium, 1 on mobile */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">
          {skills.map((group, index) => (
            <div key={index}>
              {/* Category heading — gold, tiny, all caps */}
              <h3 className="text-amber-400 text-xs uppercase tracking-widest mb-6 pb-3 border-b border-gray-800">
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.items.map((skill, i) => (
                  <li key={i} className="text-gray-400 text-sm">{skill}</li>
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