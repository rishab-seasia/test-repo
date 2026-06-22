import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
    paths: ['features/*.feature'],
    require: ['step_definitions/*.steps.ts'],
});

export default defineConfig({
    testDir,
    fullyParallel: true,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? parseInt(process.env.workers || '1') : undefined,
    reporter: [
        ['html', { outputFolder: 'html-report', open: 'never' }],
        ['json', { outputFile: 'json-report/results.json' }],
    ],
    use: {
        baseURL: process.env.APPLICATION_BASE_URL,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },
    ],
});
