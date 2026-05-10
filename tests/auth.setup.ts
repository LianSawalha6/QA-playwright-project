import { test as setup, expect } from '@playwright/test';

setup('authenticate', async ({ page }) => {

  await page.goto('https://practicesoftwaretesting.com/auth/login');

  await page.locator('[data-test="email"]').fill(
    'talaqaqa123@test.com'
  );

  await page.locator('[data-test="password"]').fill(
    'Test12345@'
  );

  await page.locator('[data-test="login-submit"]').click();

  await expect(page).toHaveURL(/account|home/, { timeout: 10000 });

  await page.context().storageState({
    path: 'playwright/.auth/user.json'
  });
});