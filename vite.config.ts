import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Dev-only: forward the contact form to AWS API Gateway (avoids CORS).
      '/api/contact': {
        target: 'https://2hz8re8g28.execute-api.ap-south-1.amazonaws.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/contact/, '/prod/contact'),
      },
    },
  },
})
