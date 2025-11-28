import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // 1. زيادة حد التنبيه (لإسكات التحذيرات البسيطة)
    chunkSizeWarningLimit: 1600,
    
    // 2. تقسيم الكود بذكاء (Smart Chunking)
    rollupOptions: {
      output: {
        manualChunks(id) {
          // فصل مكتبات الطرف الثالث (مثل React و Supabase) في ملفات مستقلة
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
});
