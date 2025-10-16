// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load env file dynamically (.env.test / .env.staging / .env.prod)
const envName = process.env.ENV ?? 'test';
const envFile =
  envName === 'prod' ? '.env.prod' :
  envName === 'staging' ? '.env.staging' :
  '.env.test';

dotenv.config({ path: path.resolve(process.cwd(), envFile) });
dotenv.config(); // fallback .env

// 
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 1,
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL,    //
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'       // 
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }]
});
