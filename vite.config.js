import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoName = 'pdf-study-prompt-generator'
const isGithubPages = process.env.GITHUB_PAGES === 'true'

export default defineConfig({
  plugins: [react()],
  base: isGithubPages ? `/${repoName}/` : '/',
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
})
