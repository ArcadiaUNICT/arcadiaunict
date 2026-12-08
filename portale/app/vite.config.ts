import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Repository GitHub Pages: https://arcadiaunict.github.io/arcadiaunict/
export default defineConfig({
  plugins: [react()],
  base: '/arcadiaunict/portale/demo/',
});
