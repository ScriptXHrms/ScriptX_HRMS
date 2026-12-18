import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  // API_URL may come from the shell or an untracked .env.development.local
  // (e.g. API_URL=http://localhost:5000 to use a local backend).
  const api = process.env.API_URL ?? loadEnv(mode, process.cwd(), '').API_URL ?? 'https://scriptx-hrms.onrender.com';
  return {
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: api,
        changeOrigin: true,
        secure: false,
        cookieDomainRewrite: { '*': '' },
        configure: (proxy) => {
          // Strip Secure flag from Set-Cookie so cookies work on http://localhost
          proxy.on('proxyRes', (proxyRes) => {
            const setCookie = proxyRes.headers['set-cookie'];
            if (setCookie) {
              proxyRes.headers['set-cookie'] = setCookie.map((c) =>
                c.replace(/;\s*Secure/gi, '').replace(/;\s*SameSite=None/gi, '; SameSite=Lax'),
              );
            }
          });
        },
      },
      '/uploads': {
        target: api,
        changeOrigin: true,
        secure: false,
        cookieDomainRewrite: { '*': '' },
      },
    },
  },
};
});
