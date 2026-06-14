# Rosemary Mbao — Personal Portfolio

A personal portfolio website built for Rosemary Mbao Samantha, a student journalist, audio storyteller, and broadcast reporter at Northwestern University. The site showcases her journalism work, broadcast experience, education, and skills in a clean, section-based layout.

This is also my first React project, so It's both a token of appreciation to a close friend and an exciting learning opportunity.

---

## What the site is

Rosemary is originally from Zambia and attends Northwestern on a full Davis UWC Scholarship. She anchors daily news on WNUR 89.3 FM (reaching ~3 million weekly listeners), reports for NUSports.com, and leads the Afrofusion Dance Troupe on campus. This portfolio is a digital home for all of that.

The site is organized into these sections:

- **Hero** — Name, title, and a one-line tagline
- **About** — Short bio and background
- **Education** — Northwestern, UWC East Africa, Pestalozzi, and Lilanda Primary
- **Skills** — Categorized by journalism, media production, communications, leadership, and languages (she speaks 7)
- **Work** — Video journalism pieces from WNUR News
- **Experience** — Full professional and extracurricular timeline
- **Contact** — Email and social links
- **Footer** — Clean sign-off

---

## Tech stack

| Tool                                    | Version | Why                            |
| --------------------------------------- | ------- | ------------------------------ |
| [React](https://react.dev)              | 18.2    | Component-based UI             |
| [Vite](https://vitejs.dev)              | 7.0     | Fast dev server and build tool |
| [Tailwind CSS](https://tailwindcss.com) | 4.3     | Utility-first styling          |
| [Three.js](https://threejs.org)         | 0.163   | 3D scene / visual element      |

---

## Project structure

```
Rose 2.0/
├── public/
│   ├── images/         # Profile photo
│   └── videos/         # Journalism video files
├── src/
│   ├── components/     # One file per section
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── Work.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── constants/
│   │   └── index.js    # All content lives here — bio, works, education, experiences, skills
│   ├── three/
│   │   └── Scene.jsx   # Three.js 3D scene
│   ├── App.jsx         # Root component that assembles all sections
│   ├── main.jsx        # React entry point
│   └── index.css       # Global styles and Tailwind imports
├── index.html
├── vite.config.js
└── package.json
```

The main idea: **all content lives in `src/constants/index.js`**. If something needs to be updated on the site — a new job, a new video, a bio change — that's the only file that needs to be edited. The components just read from it and render.

---

## Running locally

Make sure you have [Node.js](https://nodejs.org) installed (v18 or newer recommended).

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/rose-portfolio.git
cd rose-portfolio

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

Other useful commands:

```bash
npm run build    # Build for production (outputs to /dist)
npm run preview  # Preview the production build locally
```

---

## What I learned building this

This was my first React project, so a lot of things clicked here for the first time:

- **Components** — How to split a page into reusable, isolated pieces instead of one massive HTML file
- **Props and data flow** — Passing content down from a central constants file into components that just render it
- **JSX** — Writing HTML-like markup inside JavaScript and understanding why that's actually useful
- **Vite** — How modern frontend tooling works and why the dev server is so fast
- **File structure** — How to organize a project so it stays manageable as it grows
- **Tailwind CSS** — Styling directly in the markup and how utility classes beat writing custom CSS for most things

---

## Roadmap / things still to add

- [ ] Tailwind styling pass on all components (layout, typography, colors)
- [ ] Three.js scene integrated into the Hero section
- [ ] Mobile responsiveness
- [ ] Smooth scroll behavior
- [ ] Hover animations on work and experience cards
- [ ] Dark mode toggle
- [ ] Deployment to Vercel or Netlify

---

## About the developer

Built by Patrick Mulikuza — a first-time React developer learning by doing. This portfolio was built for a friend, which made it a lot more fun to ship.
