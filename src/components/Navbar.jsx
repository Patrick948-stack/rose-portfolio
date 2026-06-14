// We import personal and socials because we need the name + social links
import { personal } from '../constants'

const Navbar = () => {
  return (
    // THE NAV BAR ELEMENT
    // fixed         → sticks to the top of the screen as you scroll (doesn't scroll away)
    // top-0 left-0 right-0 → glued to top-left-right edges
    // z-50          → sits visually on top of all other content (z-index = depth layer)
    // flex          → makes children sit side-by-side (not stacked)
    // items-center  → vertically centers everything inside
    // justify-between → pushes name to the left, links to the right
    // px-8 py-5     → padding: horizontal 8 units, vertical 5 units
    // bg-black/80   → black background at 80% opacity (slightly see-through)
    // backdrop-blur-sm → blurs whatever is behind the navbar (frosted glass effect)
    // border-b border-white/10 → thin white line at the bottom, 10% opacity
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-20 lg:px-28 py-6 bg-black/80 backdrop-blur-sm border-b border-white/10">

      {/* Your name on the left — clicking it scrolls back to top */}
      {/* font-serif   → uses Playfair Display (the elegant font we set up) */}
      {/* hover:text-amber-400 → turns gold when you hover over it */}
      {/* transition-colors duration-300 → the color change animates over 300ms */}
      <a href="#hero" className="font-serif text-lg text-white hover:text-amber-400 transition-colors duration-300">
        {personal.name}
      </a>

      {/* Navigation links on the right */}
      {/* hidden md:flex → hidden on mobile, shows as a row on medium screens and up */}
      {/* gap-8 → space between each link */}
      <ul className="hidden md:flex items-center gap-8">

        {/* This is a JavaScript .map() — it loops through the array and creates one <li> per item */}
        {/* Instead of writing 6 <li> tags by hand, we write the pattern once */}
        {['about', 'education', 'work', 'skills', 'experience', 'contact'].map((item) => (
          <li key={item}>
            {/* href={`#${item}`} → builds the link: #about, #work, etc. */}
            {/* These match the id="" on each section, which is how scroll-to works */}
            {/* uppercase tracking-widest → all caps with wide letter spacing (editorial style) */}
            <a
              href={`#${item}`}
              className="text-xs text-gray-400 hover:text-white uppercase tracking-widest transition-colors duration-300"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar