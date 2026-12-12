import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    // web-llm is an async chunk and is not part of the entry download.
    chunkSizeWarningLimit: 6500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@mlc-ai/')) return 'web-llm'
        },
      },
    },
    // The model runtime is fetched only after Creative AI is chosen.
    modulePreload: {
      resolveDependencies(_filename, deps) {
        return deps.filter((dep) => !dep.includes('web-llm'))
      },
    },
  },
})
