// vitest.config.js
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
    plugins: [react()],
    test: {
        browser: {
            enabled: true,
            headless: true,
            provider: playwright(), // alternatives include JSDom, HappyDom
            instances: [{ browser: 'chromium' }],
        },
    },
});
