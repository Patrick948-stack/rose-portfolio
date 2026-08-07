// We import personal and socials because we need the name + social links
import { personal } from '../constants'

const Navbar = () => {
  return (
    // OUTER WRAPPER: fixed + centered, gives the pill room to float with
    // margin on every side instead of spanning edge-to-edge.
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">

      {/* THE PILL ITSELF
          rounded-2xl        → rectangle with rounded corners, not a full pill
          bg-black/60        → semi-transparent so page content shows through
          backdrop-blur-xl   → frosted-glass blur of whatever scrolls behind it
          border + shadow    → gives the glass panel a visible edge and lift */}
      <nav className="flex items-center justify-between gap-10 w-full max-w-5xl px-6 md:px-10 py-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/40">

        {/* Your name on the left — clicking it scrolls back to top */}
        <a href="#hero" className="font-serif text-lg text-soft-white hover:text-accent transition-colors duration-300">
          {personal.name}
        </a>

        {/* Navigation links on the right */}
        <ul className="hidden md:flex items-center gap-8">
          {['about', 'education', 'work', 'skills', 'experience', 'contact'].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                className="font-mono text-xs text-secondary hover:text-soft-white uppercase tracking-widest transition-colors duration-300"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default Navbar