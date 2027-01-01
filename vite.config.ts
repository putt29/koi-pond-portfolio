import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// @font-face hanya dibuat kalau file ada di public/assets/fonts, jadi tidak ada 404.
const localFonts = () => ({
  name: 'local-fonts',
  transformIndexHtml() {
    return [['Olivare Base', 'olivare-base'], ['Marykate', 'marykate']].flatMap(([family, file]) => {
      const ext = ['woff2', 'otf', 'ttf'].find((e) => existsSync(`public/assets/fonts/${file}.${e}`))
      return ext ? [{ tag: 'style', children: `@font-face{font-family:'${family}';src:url('/assets/fonts/${file}.${ext}');font-display:swap}`, injectTo: 'head' as const }] : []
    })
  },
})

export default defineConfig({ plugins: [react(), localFonts()] })
