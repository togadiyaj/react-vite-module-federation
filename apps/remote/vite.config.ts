import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { defineConfig } from 'vite'

const remoteOrigin =
  process.env.VITE_REMOTE_ORIGIN ??
  (process.env.CODESPACE_NAME
    ? `https://${process.env.CODESPACE_NAME}-5174.app.github.dev`
    : 'http://localhost:5174')

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'remote',
      filename: 'remoteEntry.js',
      exposes: {
        './Counter': './src/Counter.tsx',
      },
      shared: ['react', 'react-dom'],
      dts: false,
    }),
  ],
  server: {
    port: 5174,
    strictPort: true,
    origin: remoteOrigin,
    cors: {
      origin: [
        /^http:\/\/localhost:5173$/,
        /^https:\/\/[a-z0-9-]+-5173\.app\.github\.dev$/,
      ],
    },
  },
  build: {
    target: 'esnext',
  },
})
