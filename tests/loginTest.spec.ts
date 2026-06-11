import { test, expect } from '@playwright/test';

// const rahulEmail = process.env.RAHUL_EMAIL;
// const rahulPassword = process.env.RAHUL_PASSWORD;

test('login to Rahul Shetty Academy client', async ({ page }) => {
 // test.skip(!rahulEmail || !rahulPassword, 'Set RAHUL_EMAIL and RAHUL_PASSWORD to run login test');

  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();

});
