import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  const apiKey = env.API_KEY || env.VITE_API_KEY || env.GOOGLE_API_KEY || '';
  // Use the provided key as default if env var is missing
  const nutritionApiKey = env.NUTRITION_API_KEY || env.VITE_NUTRITION_API_KEY || 'r+LX6Rx4Iegf4o0O4NSmhg==LrQzjm66CcuddHG2';

  return {
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(apiKey),
      'process.env.NUTRITION_API_KEY': JSON.stringify(nutritionApiKey)
    }
  }
})