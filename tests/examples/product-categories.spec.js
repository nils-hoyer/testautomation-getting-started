import { test, expect } from '@playwright/test';

test('should have 6 products in Hemden category', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('nav-link-hemden').click();
  await expect(page.getByTestId('product-item').first()).toContainText('Business Hemdhemden34.99 €');
  await expect(page.getByTestId('product-item').last()).toContainText('Tank Tophemden14.99 €');
  await expect(page.getByTestId('product-item')).toHaveCount(6);
});