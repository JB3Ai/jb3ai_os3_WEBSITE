import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

let buildCommit = 'unknown';
let buildDate = 'unknown';
try {
  const { execSync } = require('child_process');
  buildCommit = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
} catch {}
try {
  buildDate = new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC';
} catch {}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    base: '/',
    define: {
      'import.meta.env.BUILD_COMMIT': JSON.stringify(buildCommit),
      'import.meta.env.BUILD_DATE': JSON.stringify(buildDate),
    }
  };
});
