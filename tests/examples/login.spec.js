import { test, expect } from '@playwright/test';

test('should login successfully', async ({ page }) => {
  await page.goto('https://test-boutique.vercel.app/');
  await page.getByTestId('login-icon').click();
  await page.getByTestId('login-email').fill('max@mail.de');
  await page.getByTestId('login-password').fill('12345');
  await page.getByTestId('login-button').click();
  await expect(page.getByTestId('user-avatar')).toContainText('MM');
});

test('should show error with bad email', async ({ page }) => {
  await page.goto('https://test-boutique.vercel.app/login');
  await page.getByTestId('login-password').fill('12345');
  await page.getByTestId('login-email').fill('invalid@mail.de');
  await page.getByTestId('login-button').click();
  await expect(page.locator('[id="1"]')).toContainText('Benutzer nicht gefunden');
});

test('should show error with bad password', async ({ page }) => {
  await page.goto('https://test-boutique.vercel.app/login');
  await page.getByTestId('login-email').fill('max@mail.de');
  await page.getByTestId('login-password').fill('invalidPassword');
  await page.getByTestId('login-button').click();
  await expect(page.locator('[id="1"]')).toContainText('Benutzer nicht gefunden');
});

test('should show invalidity messages for empty fields', async ({ page }) => {
  await page.goto('https://test-boutique.vercel.app/login');
  await page.getByTestId('login-button').click();
  await expect(page.locator('[id="1"]')).toContainText('E-Mail-Adresse ist erforderlich');
  await page.getByTestId('login-email').fill('max@mail.de');
  await page.getByTestId('login-button').click();
  await expect(page.locator('[id="2"]')).toContainText('Passwort ist erforderlich');
});





