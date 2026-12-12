import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'REACT_APP_')
  const base = mode === 'production' ? (process.env.PUBLIC_URL || '/PhonePriceVista/') : '/'
  return {
    base,
    // Expose only the public API URL, never all host environment variables.
    define: {
      'process.env.REACT_APP_API_URL': JSON.stringify(env.REACT_APP_API_URL || ''),
      'process.env.PUBLIC_URL': JSON.stringify(base.replace(/\/$/, '')),
    },
    server: { port: Number(loadEnv(mode, process.cwd(), 'PORT').PORT) || 3000 },
    build: { outDir: 'build' },
    test: { environment: 'jsdom', setupFiles: ['./src/setupTests.ts'] },
  }
})
