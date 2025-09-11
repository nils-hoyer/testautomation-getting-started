import { test, expect } from '@playwright/test';

test('should have order details', async ({ page }) => {
  await page.goto('/login');
  await page.getByTestId('login-email').fill('max@mail.de');
  await page.getByTestId('login-password').fill('12345');
  await page.getByTestId('login-button').click();
  await page.getByTestId('user-menu-button').click();
  await page.getByTestId('user-menu-orders').click();
  await expect(page.getByTestId('order-id')).toContainText('4s222405-a469-4333-b3c3-4d322902646e');
});