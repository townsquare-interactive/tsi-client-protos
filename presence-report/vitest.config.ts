/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/test/setup.ts',
        globalSetup: './src/test/globalSetup.ts',
        css: false,
        mockReset: true,
        alias: {
            '@': '/src',
        },
    },
})
