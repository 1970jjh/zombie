import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      // 보안: 실제 API 키를 define 으로 주입하지 마세요. 값이 브라우저 번들(JS)에 그대로 노출됩니다.
      // AI 기능을 다시 켜려면 서버 함수(프록시)에서만 GEMINI_API_KEY 를 읽도록 구성하세요.
      define: {
        'process.env.API_KEY': JSON.stringify(''),
        'process.env.GEMINI_API_KEY': JSON.stringify('')
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
