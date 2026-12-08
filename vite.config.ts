import { defineConfig, type Plugin } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { site } from './src/config/site.config'

// Resuelve imports "figma:asset/<archivo>" hacia src/assets
function figmaAssetResolver(): Plugin {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        return path.resolve(__dirname, 'src/assets', id.replace('figma:asset/', ''))
      }
    },
  }
}

// Sustituye %SITE_*% en index.html con los valores de site.config.ts
function siteMeta(): Plugin {
  const vars: Record<string, string> = {
    SITE_TITLE: site.title, SITE_DESCRIPTION: site.description,
    SITE_SHARE_TITLE: site.shareTitle, SITE_URL: site.url,
    SITE_BASE: site.basePath, SITE_THEME_COLOR: site.themeColor, SITE_LOCALE: site.locale,
  }
  return {
    name: 'site-meta',
    transformIndexHtml: (html) => html.replace(/%(SITE_[A-Z_]+)%/g, (_, k) => vars[k] ?? ''),
  }
}

export default defineConfig({
  plugins: [figmaAssetResolver(), siteMeta(), react(), tailwindcss()],
  base: site.basePath,
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
