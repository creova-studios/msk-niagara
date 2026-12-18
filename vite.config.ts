import { defineConfig, type Plugin } from 'vite'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

function repositoryContent(): Plugin {
  const moduleId = 'virtual:repository-content';
  const resolvedId = `\0${moduleId}`;

  return {
    name: 'repository-content',
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    async load(id) {
      if (id !== resolvedId) return;
      const source = new URL('./scripts/pages/content.mjs', import.meta.url);
      const { loadRepositoryContent } = await import(source.href);
      return `export default ${JSON.stringify(await loadRepositoryContent())}`;
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/msk-niagara/' : '/',
  build: {
    outDir: mode === 'pages' ? 'dist-pages' : 'dist',
  },
  plugins: [
    react(),
    tailwindcss(),
    repositoryContent(),
    {
      name: 'pages-preview-metadata',
      transformIndexHtml(html) {
        if (mode === 'pages') return html.replace('content="index, follow"', 'content="noindex, follow"');
      },
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5000,
    host: '0.0.0.0',
    allowedHosts: true,
    proxy: {
      '/__mockup': {
        target: 'http://localhost:23636',
        changeOrigin: true,
        ws: true,
      },
    },
  },
}))
