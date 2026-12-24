import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// مسارات نسبية: يعمل على GitHub Pages وVercel وأي مجلد فرعي
export default defineConfig({ base: './', plugins: [react()] })
