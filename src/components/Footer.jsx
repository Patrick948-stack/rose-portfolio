import { developper, personal, socials } from '../constants'

const Footer = () => {
  return (
    <footer className="py-16 border-t border-gray-800 bg-gray-950 flex flex-col sm:flex-row justify-center items-center gap-4">
      <div className="max-w-4xl mx-auto px-8 md:px-16 w-full flex flex-col md:flex-row items-center justify-between gap-6">

        <p className="text-gray-600 text-xs">
          © {new Date().getFullYear()} {personal.name}. Made by Patrick MM with ♥. All rights reserved.
        </p>

        <div className="flex gap-6">
          <a
            href={developper.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 text-xs uppercase tracking-widest hover:text-amber-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={developper.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 text-xs uppercase tracking-widest hover:text-amber-400 transition-colors"
          >
            Instagram
          </a>
          <a
            href={developper.github}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 text-xs uppercase tracking-widest hover:text-amber-400 transition-colors"
          >
            Github
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
