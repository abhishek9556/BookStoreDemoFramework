import { defineConfig } from '@playwright/test';
import {envTestData} from './src/config/env';


export default defineConfig({
    testDir: './src/tests',
    timeout: 30000,
    reporter: 'html',
    use: {
        baseURL: envTestData.baseUrl,
        trace: 'on-first-retry',
    },
});