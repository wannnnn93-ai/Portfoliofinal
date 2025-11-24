import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 👇 这里是关键：设置您的 GitHub 仓库名称
  // 如果您的仓库名是 my-portfolio，就保持原样
  // 如果是别的名字，请改成 '/您的仓库名/'
  base: '/Portfoliofinal/', 
})