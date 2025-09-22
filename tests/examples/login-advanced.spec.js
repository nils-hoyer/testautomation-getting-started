import { test, expect } from '@playwright/test';

test(parameter1, parameter2);

test('should login successfully', async ({ page }) => {
  //Locator
  await page.getByTestId('login-icon')
  await page.getByRole('button', { name: 'Jetzt kaufen' })
  await page.getByText('Gesamt (inkl. MwSt.)79.99 €')

  //Actions
  await page.goto('https://test-boutique.vercel.app/');
  await page.getByRole('button', { name: 'Jetzt kaufen' }).click();
  await page.getByTestId('nav-search-input').fill('test');
  await page.getByRole('checkbox', { name: 'Ich akzeptiere die' }).check();

  //Assertions
  await expect(await page.getByTestId('login-icon')).toContainText('Logge dich ein');
  await expect(await page.getByTestId('product-add-button')).isDisabled();
  await expect(await page.getByTestId('listitem')).toHaveCount(6);
  await expect(page).toHaveURL('/basket');
});