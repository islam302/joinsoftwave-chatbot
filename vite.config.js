const { defineConfig } = require('vite')
const react = require('@vitejs/plugin-react')

module.exports = defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/chat': {
        target: 'https://unachatbot-po0f.onrender.com',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
