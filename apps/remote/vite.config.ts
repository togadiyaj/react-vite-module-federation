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
        './Counter': './src/CounterBridge.tsx',
      },
      dts: false,
    }),
  ],
  server: {
    port: 5174,
    strictPort: true,
    host: '0.0.0.0',
    origin: remoteOrigin,
    cors: {
      origin: [
        /^http:\/\/localhost:5173$/,
        /^http:\/\/localhost:8100$/,
        /^http:\/\/localhost$/,
        /^http:\/\/10\.\d+\.\d+\.\d+:5173$/,
        /^http:\/\/10\.0\.2\.2:5173$/,
        /^capacitor:\/\/localhost$/,
        /^https:\/\/[a-z0-9-]+-5173\.app\.github\.dev$/,
      ],
    },
  },
  build: {
    target: 'esnext',
  },
})
