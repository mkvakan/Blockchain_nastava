import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      "/sepolia-rpc": {
        target: "https://gateway.tenderly.co",
        changeOrigin: true,
        rewrite: () => "/public/sepolia",
      },
    },
  },
})
