import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // 👈 이게 바로 그 "--host" 옵션을 항상 켜두는 설정이다!
    port: 5173  // 포트도 5173으로 고정
  }
})