import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
        // the app imports some views without ".vue", as Vue CLI allows
        extensions: ['.mjs', '.js', '.json', '.vue'],
    },
    define: { 'process.env.BASE_URL': JSON.stringify('/ShoppingCartVueJs/') },
    test: {
        environment: 'jsdom',
        include: ['tests/**/*.test.js'],
        coverage: { include: ['src/**/*.{js,vue}'], exclude: ['src/main.js', 'src/views/sub-views/test.vue'] },
    },
});
