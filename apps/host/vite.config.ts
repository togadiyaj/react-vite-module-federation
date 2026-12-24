import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { defineConfig } from 'vite'

const remoteEntry =
  process.env.VITE_REMOTE_ENTRY ??
  (process.env.CODESPACE_NAME
    ? `https://${process.env.CODESPACE_NAME}-5174.app.github.dev/remoteEntry.js`
    : 'http://localhost:5174/remoteEntry.js')

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'host',
      remotes: {
        remote: {
          type: 'module',
          name: 'remote',
          entry: remoteEntry,
          entryGlobalName: 'remote',
          shareScope: 'default',
        },
      },
      shared: ['react', 'react-dom'],
      dts: false,
    }),
  ],
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    target: 'esnext',
  },
})
