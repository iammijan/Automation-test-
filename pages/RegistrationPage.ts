import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

test('Registration First Page', async ({ page }) => {
  const home = new HomePage(page);
  await home.gotoHome();
  await home.openLogin();
});

test('Registration Second Page', async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);

  await home.gotoHome();
  await home.openLogin();

  // env 
  await login.signup(process.env.NAME!, process.env.TEST_EMAIL!);
  await login.expectAccountInfoPage();
});
