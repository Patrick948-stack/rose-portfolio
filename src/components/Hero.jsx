import { personal } from '../constants'

const Hero = () => {
  return (
    // min-h-screen → this section is at least as tall as the browser window
    // relative     → required so the absolute children know what to position against
    // flex items-center → vertically centers the text content
    <section id="hero" className="relative min-h-screen flex items-center">

      {/* ---- BACKGROUND LAYER ---- */}
      {/* absolute inset-0 → stretches to cover the entire section (top/right/bottom/left = 0) */}
      <div className="absolute inset-0">

        {/* Your photo fills the entire background */}
        {/* object-cover → image fills the box without stretching (like background-size: cover) */}
        {/* object-top   → keeps the top of the image in frame (your face stays visible) */}
        <img
          src={personal.avatar}
          alt={personal.name}
          className="w-full h-full object-cover object-top"
        />

        {/* This div has no content — it's purely a color overlay on top of the photo */}
        {/* bg-gradient-to-r → gradient goes left → right */}
        {/* from-black       → starts as solid black on the left */}
        {/* via-black/75     → middle is 75% black */}
        {/* to-black/10      → right side is nearly transparent (photo shows through) */}
        {/* This is how we make text readable over a photo without hiding the photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/10" />
      </div>

      {/* ---- TEXT CONTENT LAYER ---- */}
      {/* relative z-10 → sits on top of the background layer */}
      {/* px-8 md:px-16 lg:px-24 → padding grows as screen gets bigger */}
      {/* max-w-2xl → limits text width so it doesn't stretch across the whole screen */}
      <div className="relative z-10 px-8 md:px-20 lg:px-28 max-w-2xl">

        {/* Small location label above your name */}
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-6">
          {personal.location}
        </p>

        {/* Your name — large editorial serif font */}
        {/* text-5xl md:text-7xl → size 5xl on mobile, 7xl on desktop */}
        {/* leading-tight → reduces line height so multi-line name looks intentional */}
        <h1 className="font-serif text-5xl md:text-7xl text-white leading-tight mb-14">
          {personal.name}
        </h1>

        {/* Decorative gold line — this is a design element, not text */}
        {/* w-16 h-px → 16 units wide, 1 pixel tall */}
        {/* bg-amber-400 → filled with gold color */}
        <div className="w-16 h-px bg-amber-400 mb-10" />

        <h2 className="text-xl md:text-2xl text-gray-300 font-light mb-8">
          {personal.title}
        </h2>

        <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-12 max-w-lg">
          {personal.tagline}
        </p>

        {/* Button — styled with a border, not a filled background */}
        {/* hover:bg-amber-400 hover:text-black → on hover: fills gold, text goes black */}
        {/* This is called a "ghost button" — common in editorial design */}
        <a
          href="#work"
          className="inline-block px-8 py-3 border border-amber-400 text-amber-400 text-xs uppercase tracking-widest hover:bg-amber-400 hover:text-black transition-all duration-300"
        >
          See My Work
        </a>
      </div>
    </section>
  )
}

export default Hero