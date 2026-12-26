import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vercel mengisi variabel ini saat build; dipakai agar pratinjau tautan (WhatsApp dll.) punya gambar.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = host ? `https://${host}` : '';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    },
  ],
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
    // Nama file di sini berubah tiap build, jadi aman disimpan lama oleh browser (lihat vercel.json).
    assetsDir: '_app',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
