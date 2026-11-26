import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,       // Порт сервера (по умолчанию 5173)
    host: true,       // Доступ по локальной сети (IP-адресу)
  },
});
