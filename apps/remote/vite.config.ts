import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { defineConfig } from 'vite'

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
    origin: process.env.VITE_REMOTE_ORIGIN ?? 'http://localhost:5174',
  },
  build: {
    target: 'esnext',
  },
})
