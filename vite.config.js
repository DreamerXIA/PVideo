import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages 构建时由工作流传入仓库路径；普通服务器保持根路径。
  base: process.env.BASE_PATH || '/',
})
