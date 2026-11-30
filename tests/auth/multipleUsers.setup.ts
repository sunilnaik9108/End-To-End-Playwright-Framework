
import { test as setup, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { credentials } from '../../test-data/credentials';

const authDirectory = path.resolve('playwright/.auth');

const users = [
    {
        name: 'standard-user',
        credentials: credentials.standardUser
    },
    {
        name: 'problem-user',
        credentials: credentials.problemUser
    },
    {
        name: 'performance-user',
        credentials: credentials.performanceGlitchUser
    }
];

for (const user of users) {

    setup(`AUTH_SETUP - Authenticate ${user.name}`, async ({ page }) => {

        await mkdir(authDirectory, { recursive: true });
        // Navigate to SauceDemo
        await page.goto('/');

        // Enter user credentials
        await page.getByTestId('username').fill(user.credentials.username);
        await page.getByTestId('password').fill(user.credentials.password);

        // Click login
        await page.getByTestId('login-button').click();

        // Verify successful login
        await expect(page).toHaveURL(/inventory\.html/);

        // Save separate authentication state
        await page.context().storageState({
            path: path.join(authDirectory, `${user.name}.json`)
        });

        console.log(`Authentication state saved for ${user.name}`);

    });

}
