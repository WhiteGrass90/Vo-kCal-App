import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // We use (process as any).cwd() to avoid potential type issues in some environments
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  return {
    plugins: [react()],
    define: {
      // Polyfill process.env.API_KEY for the Gemini Service
      // Ensure we default to empty string if undefined to prevent JSON.stringify(undefined) issues
      'process.env.API_KEY': JSON.stringify(env.API_KEY || '')
    }
  }
})