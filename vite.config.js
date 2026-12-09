import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // Forward only non-secret demo mode flags; never expose private environment variables.
  const demoMode = env.VITE_DEMO_MODE ?? env.DEMO_MODE ?? (mode === 'demo' ? 'true' : '')
  const appEnv = env.VITE_APP_ENV ?? env.APP_ENV ?? (mode === 'demo' ? 'demo' : '')
  const demoRequired = env.VITE_DEMO_REQUIRED ?? env.DEMO_REQUIRED ?? ''

  return {
    plugins: [react()],
    define: {
      'import.meta.env.VITE_DEMO_MODE': JSON.stringify(demoMode),
      'import.meta.env.VITE_APP_ENV': JSON.stringify(appEnv),
      'import.meta.env.VITE_DEMO_REQUIRED': JSON.stringify(demoRequired),
    },
  }
})
