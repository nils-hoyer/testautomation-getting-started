import { test, expect } from '@playwright/test';

test('test registration successfully', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('login-icon').click();
  await page.getByTestId('auth-tab-registration').click();
  await page.getByRole('textbox', { name: 'E-Mail-Adresse' }).click();
  await page.getByRole('textbox', { name: 'E-Mail-Adresse' }).fill('me' + Date.now() + '@mail.de');
  await page.getByRole('textbox', { name: 'Passwort', exact: true }).fill('12345');
  await page.getByRole('textbox', { name: 'Passwort wiederholen' }).fill('12345');
  await page.getByRole('checkbox', { name: 'Ich akzeptiere die' }).check();
  await page.getByRole('button', { name: 'Konto erstellen' }).click();
  await expect(page.getByTestId('user-avatar')).toContainText('me');
});

test('test registration failed with existing email', async ({ page }) => {
  await page.goto('/registration');
  await page.getByRole('textbox', { name: 'E-Mail-Adresse' }).fill('max@mail.de');
  await page.getByRole('textbox', { name: 'Passwort', exact: true }).fill('12345');
  await page.getByRole('textbox', { name: 'Passwort wiederholen' }).fill('12345');
  await page.getByRole('checkbox', { name: 'Ich akzeptiere die' }).check();
  await page.getByRole('button', { name: 'Konto erstellen' }).click();
  await expect(page.locator('[id="1"]')).toContainText('E-Mail-Adresse bereits vorhanden');
});

test('test registration failed with empty fields', async ({ page }) => {
  await page.goto('/registration');
  await page.getByRole('button', { name: 'Konto erstellen' }).click();
  const email = await page.getByRole('textbox', { name: 'E-Mail-Adresse' }).evaluate(element => element.checkValidity());
  const password = await page.getByRole('textbox', { name: 'Passwort', exact: true }).evaluate(element => element.checkValidity());
  const passwordRepeat = await page.getByRole('textbox', { name: 'Passwort wiederholen' }).evaluate(element => element.checkValidity());
  const terms = await page.getByRole('checkbox', { name: 'Ich akzeptiere die' }).evaluate(element => element.checkValidity());
  expect(email).toBe(false);
  expect(password).toBe(false);
  expect(passwordRepeat).toBe(false);
  expect(terms).toBe(false);
});