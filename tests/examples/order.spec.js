import { test, expect } from '@playwright/test';

test('should order products', async ({ page }) => {
  await page.goto('/registration');
  await page.getByRole('textbox', { name: 'E-Mail-Adresse' }).fill('max' + Date.now() + '@mail.de');
  await page.getByRole('textbox', { name: 'Passwort', exact: true }).fill('12345');
  await page.getByRole('textbox', { name: 'Passwort wiederholen' }).fill('12345');
  await page.getByRole('checkbox', { name: 'Ich akzeptiere die' }).check();
  await page.getByRole('button', { name: 'Konto erstellen' }).click();

  await page.getByTestId('product-item').nth(0).click();
  await page.getByTestId('variant-selector').locator('a').nth(0).click();
  await page.getByTestId('product-add-button').click();
  await expect(page.locator('[id="2"]')).toContainText('Anzughose wurde zum Warenkorb hinzugefügt');

  await page.goto('/');
  await page.getByTestId('product-item').nth(1).click();
  await page.getByTestId('variant-selector').locator('a').first().click();
  await page.getByTestId('product-add-button').click();
  await expect(page.locator('[id="1"]')).toContainText('Business Hemd wurde zum Warenkorb hinzugefügt');

  await page.getByTestId('basket-icon').click();
  await expect(page.locator('section')).toContainText('AnzughoseHosenGröße: M79.99 €Entfernenaus Warenkorb');
  await expect(page.locator('section')).toContainText('Business HemdHemdenGröße: L34.99 €Entfernenaus Warenkorb');
  await expect(page.locator('section')).toContainText('Nettobetrag96.62 €Mehrwertsteuer (19%)18.36 €Gesamt (inkl. MwSt.)114.98 €');
  await page.getByRole('button', { name: 'Jetzt kaufen' }).click();
  await expect(page.locator('body')).toContainText('Bestellung erfolgreich!');
  await expect(page.locator('section')).not.toBeEmpty();
});