import { personal } from '../constants'

const About = () => {
  return (
    // py-24 → big vertical padding top and bottom (creates breathing room between sections)
    // bg-gray-950 → slightly lighter than pure black — alternating section colors helps readability
    <section id="about" className="py-36 bg-gray-950">

      {/* max-w-4xl mx-auto → limits width and centers the content on wide screens */}
      <div className="max-w-4xl mx-auto px-8 md:px-16">

        {/* Section label + heading — this pattern repeats on every section */}
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-2">Who I Am</p>
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-16">About</h2>

        {/* grid md:grid-cols-2 → on desktop: two equal columns side by side */}
        {/* gap-20 → large space between the two columns */}
        {/* items-center → vertically aligns the columns to their middle */}
        <div className="grid md:grid-cols-2 gap-20 items-center">

          {/* Left column: bio text */}
          <div>
            <p className="text-gray-300 text-lg text-justify leading-relaxed mb-20">
              {personal.bio}
            </p>
            <p className="text-amber-400 text-xs uppercase tracking-widest mt-6">
              {personal.location}
            </p>
          </div>

          {/* Right column: photo with a decorative border effect */}
          {/* relative → needed so the decorative border can be positioned inside it */}
          <div className="relative overflow-hidden">
            {/* aspect-[3/4] → forces a portrait ratio (taller than wide) */}
            {/* grayscale → black and white by default */}
            {/* hover:grayscale-0 → removes the B&W effect on hover (reveals color) */}
            {/* This is a subtle interactive moment — feels polished */}
            <img
              src={personal.avatar}
              alt={personal.name}
              className="w-full aspect-[3/4] object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
            />

            {/* This is a purely decorative gold border */}
            {/* It has no content — just positioned slightly offset from the image */}
            {/* -bottom-4 -right-4 → offset 4 units down and to the right */}
            {/* -z-10 → sits BEHIND the photo */}
            {/* w-full h-full → same size as the image */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-amber-400 -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About