import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // macOS silently updates file metadata (Spotlight, iCloud, Time Machine),
      // which tricks Vite's file watcher into thinking files changed.
      // awaitWriteFinish tells the watcher: "wait until the file has been
      // stable for 500ms before treating it as a real change."
      // This stops the restart loop caused by metadata-only touches.
      awaitWriteFinish: {
        stabilityThreshold: 500,
        pollInterval: 100,
      },
    },
  },
})
