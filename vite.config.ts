import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';

/**
 * Social and canonical metadata need absolute URLs. When APP_URL is set at
 * build time (e.g. APP_URL=https://myca.example.com), the `__APP_URL__`
 * placeholders in index.html become that origin. Without it, image URLs stay
 * root-relative and the canonical / og:url tags are left out rather than
 * pointing somewhere wrong.
 */
function appMetadata(appUrl: string): Plugin {
  return {
    name: 'myca-app-metadata',
    transformIndexHtml(html) {
      let out = html.split('__APP_URL__').join(appUrl);
      if (!appUrl) {
        out = out
          .replace(/\s*<!-- Canonical address[^>]*-->\s*<link rel="canonical"[^>]*>/, '')
          .replace(/\s*<meta property="og:url"[^>]*>/, '');
      }
      return out;
    }
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  const rawUrl = (env.APP_URL || '').trim();
  const appUrl = /^https?:\/\//.test(rawUrl) ? rawUrl.replace(/\/+$/, '') : '';

  return {
    plugins: [react(), tailwindcss(), appMetadata(appUrl)],
    build: {
      rollupOptions: {
        output: {
          // Long-lived vendor code in its own cacheable files, so app updates
          // don't force users to re-download React or the animation library.
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (/[\\/]node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'vendor-motion';
            if (/[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/.test(id)) return 'vendor-react';
            return undefined;
          }
        }
      }
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify - file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
