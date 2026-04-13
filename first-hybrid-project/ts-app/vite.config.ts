import { defineConfig } from 'vite';

export default defineConfig({
    root: '.',
    server: {
        port: 63342,
        open: true,
    },
    build: {
        outDir: 'dist',
    }
});
