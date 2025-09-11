import { test, expect } from '@playwright/test';

test('should login successfully', async ({ page }) => {
  await page.goto('/registration');
  await page.getByRole('textbox', { name: 'E-Mail-Adresse' }).fill('max' + Date.now() + '@mail.de');
  await page.getByRole('textbox', { name: 'Passwort', exact: true }).fill('12345');
  await page.getByRole('textbox', { name: 'Passwort wiederholen' }).fill('12345');
  await page.getByRole('checkbox', { name: 'Ich akzeptiere die' }).check();
  await page.getByRole('button', { name: 'Konto erstellen' }).click();
  await page.getByTestId('user-menu-button').click();
  await page.getByTestId('user-menu-settings').click();
  await expect(page.getByTestId('current-avatar-image')).toBeHidden();

  await page.getByRole('radio', { name: 'Keine Angabe' }).check();
  //Variant 1: Using setInputFiles on the file input element located by test id
  await page.getByTestId('avatar-file-input').setInputFiles('docs/playwright-extension.png');
  //Variant 2: Using setInputFiles directly on the input element
  // const [fileChooser] = await Promise.all([
  //   page.waitForEvent('filechooser'),
  //   page.getByRole('button', { name: 'Foto hochladen' }).click(),
  // ]);
  // await fileChooser.setFiles('docs/npm-scripts.png');
  await page.getByTestId('user-settings-save').click();
  await expect(page.locator('[id="2"]')).toContainText('Benutzerdaten erfolgreich aktualisiert');

  await page.goto('/user/settings');
  await expect(page.getByRole('radio', { name: 'Keine Angabe' })).toBeChecked();
  await expect(page.getByTestId('current-avatar-image')).toBeVisible();
});