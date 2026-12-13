import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    react(),
    viteStaticCopy({
      targets:[
        {
          src:'./src/crapsgame/crapsgame.js',
          dest: './src/crapsgame/',
          rename: { stripBase: true }
        },
        {
          src:'./src/randomQuoteGenerator/randomQuoteGenerator.js',
          dest: './src/randomQuoteGenerator/',
          rename: { stripBase: true }
        },
        {
          src:'./src/aboutmesection/Damife_Junior_Web_Developer_Resume.pdf',
          dest: './src/aboutmesection/',
          rename: { stripBase: true }
        }
      ]
    })
  ],
})
