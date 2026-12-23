import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    TanStackRouterVite({ autoCodeSplitting: true }),
    react()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '~features': path.resolve(__dirname, './src/features'),
      '~components': path.resolve(__dirname, './src/components'),
      '~lib': path.resolve(__dirname, './src/lib'),
      '~assets': path.resolve(__dirname, './src/assets'),
    },
  },
})
