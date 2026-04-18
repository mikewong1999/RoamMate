import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // 這會讓 App 的圖示與檔案被自動緩存，達到離線可用
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'RoamMate',
        short_name: 'RoamMate',
        description: 'RoamMate - 你的動森風旅遊規劃夥伴',
        theme_color: '#F7F4EB',
        background_color: '#F7F4EB',
        display: 'standalone', // 👈 讓它像 App 一樣沒有網址列
        icons: [
          {
            src: 'favicon.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
          },
          {
            src: 'favicon.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
          }
        ],
      },
      devOptions: {
        enabled: true // 在開發模式下也能測試 PWA 功能
      }
    })
  ],
})