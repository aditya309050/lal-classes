import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
  },
  // Expose VITE_ and Vercel's public SUPABASE_VITE_ vars only (never exposes secret/service_role keys)
  envPrefix: ['VITE_', 'SUPABASE_VITE_'],
})
