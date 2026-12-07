import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import Icons from 'unplugin-icons/vite'
import seoPages from './plugins/seoPages.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [
      react(),
      tailwindcss(),
      Icons({ compiler: 'jsx', jsx: 'react' }),
      seoPages({ verification: env.VITE_GOOGLE_SITE_VERIFICATION, apiUrl: env.VITE_ADMIN_API_URL }),
    ],
  }
})
