import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Registration First Page', async ({ page }) => {
  const home = new HomePage(page);
  await home.gotoHome();
  await home.openLogin();                // এখন /login এ
});

test('Registration Second Page', async ({ page }) => {
  // সরাসরি /login-এ যাই (আইসোলেটেড টেস্ট)
  await page.goto('/login');

  await expect(page.getByText('New User Signup!')).toBeVisible();
  await page.fill('input[data-qa="signup-name"]', process.env.NAME!);
  await page.fill('input[data-qa="signup-email"]', process.env.TEST_EMAIL!);
  await page.click('button[data-qa="signup-button"]');

  await expect(page.getByText('Enter Account Information')).toBeVisible();
});
