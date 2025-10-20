import {defineConfig, devices} from "@playwright/test";
import * as dotenv from "dotenv";

dotenv.config({path: ".env.test"});

console.log(process.env.BASE_URL);
console.log(process.env.USER_EMAIL);
console.log(process.env.USER_PASSWORD);
export default defineConfig({
    testDir: 'src/tests/',
    fullyParallel: true,
    workers: 1,
    reporter: [
        ['html'],
        ['json', { outputFile: 'test-results/results.json' }],
        ['list']
    ],
    expect: {
        timeout: 7000
    },
    projects: [
        // {
        //     name: 'e2e',
        //     use: {
        //         headless: false,
        //         baseURL: process.env.BASE_URL,
        //         screenshot: "on",
        //         video: "on",
        //     },
        // },
        {
            name: 'Chromium',
            use: { ...devices['Desktop Chrome'],
                headless: false,
                baseURL: process.env.BASE_URL,
                screenshot: "on",
                video: "on",
             },
        },
        {
            name: 'Firefox',
            use: { ...devices['Desktop Firefox'],
                headless: false,
                baseURL: process.env.BASE_URL,
                screenshot: "on",
                video: "on",
             },
        },
    ]

})