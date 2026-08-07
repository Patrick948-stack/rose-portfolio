// ─────────────────────────────────────────────────────────────────────────────
// IMPORTS — calling specific tools into the project before anything runs.
// { curly braces } = named export (picking one thing from a package).
// No curly braces   = default export (taking the main thing a package provides).
// ─────────────────────────────────────────────────────────────────────────────

import { StrictMode } from 'react'             // safety wrapper: catches bugs in development only
import { createRoot } from 'react-dom/client'  // connects React to the HTML page
import { gsap } from 'gsap'                    // animation engine: moves, fades, transforms elements
import { ScrollTrigger } from 'gsap/ScrollTrigger' // GSAP plugin: watches scroll position, fires animations
import Lenis from 'lenis'                      // replaces browser's mechanical scroll with a smooth glide
import './index.css'                           // global styles — no variable needed, just "apply everywhere"
import App from './App.jsx'                    // your entire website lives inside this component

// ─────────────────────────────────────────────────────────────────────────────
// REGISTER GSAP PLUGIN
// GSAP ships lean. ScrollTrigger is an optional feature (plugin) you must
// explicitly switch on — like installing an app on a phone.
// This runs ONCE here at startup so every component can use it immediately.
// If you registered it inside a component instead, it could load too late.
// To add more plugins later: gsap.registerPlugin(ScrollTrigger, TextPlugin, ...)
// ─────────────────────────────────────────────────────────────────────────────

gsap.registerPlugin(ScrollTrigger)

// ─────────────────────────────────────────────────────────────────────────────
// LENIS SMOOTH SCROLL SETUP
// By default, browsers scroll in discrete pixel jumps — mechanical and abrupt.
// Lenis intercepts those scroll events and replaces them with a physics-based
// glide that decelerates naturally, like a car easing to a stop.
//
// "new Lenis()" — the keyword "new" builds one working instance from the
// Lenis class blueprint. Options inside { } let you configure its behavior.
//
// duration: how many seconds the scroll takes to settle after a gesture.
//   Lower (0.8) = snappier. Higher (2.0) = floatier.
// ─────────────────────────────────────────────────────────────────────────────

const lenis = new Lenis({
  duration: 1.2,
})

// ─────────────────────────────────────────────────────────────────────────────
// SYNC LENIS + GSAP — the three most important lines in this file.
//
// The problem: Lenis controls scrolling. ScrollTrigger watches scrolling to
// fire animations. If they run on separate timelines they fall out of sync —
// animations fire at the wrong scroll position.
//
// Line 1: lenis.on('scroll', ScrollTrigger.update)
//   Every time Lenis moves the scroll position it fires a 'scroll' event.
//   This tells ScrollTrigger to immediately recalculate when that happens.
//   lenis.on() is an event listener — "when this event fires, run this function."
//
// Line 2: gsap.ticker.add(...)
//   GSAP has a ticker — a heartbeat that fires ~60 times per second (one per frame).
//   Instead of letting Lenis run its own frame loop, we drive it from GSAP's loop.
//   This guarantees both systems tick in perfect sync on every single frame.
//   lenis.raf() expects milliseconds; GSAP's time is in seconds, so we multiply by 1000.
//
// Line 3: gsap.ticker.lagSmoothing(0)
//   When you switch browser tabs, GSAP pauses. When you return, it normally
//   fast-forwards animations to "catch up" — causing a jarring snap.
//   Setting this to 0 disables that catch-up so animations resume smoothly.
// ─────────────────────────────────────────────────────────────────────────────

lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add((time) => {
  lenis.raf(time * 1000)
})

gsap.ticker.lagSmoothing(0)

// ─────────────────────────────────────────────────────────────────────────────
// START THE APP
// By the time this line runs, everything above is already set up:
//   ✓ GSAP ready
//   ✓ ScrollTrigger registered
//   ✓ Lenis running
//   ✓ Both systems synced
//
// createRoot finds the empty <div id="root"> in index.html and hands it to React.
// .render() fills that div with <App /> — your entire website.
// StrictMode wraps the app as a safety net during development (no effect in production).
// ─────────────────────────────────────────────────────────────────────────────

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
