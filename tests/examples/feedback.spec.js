import { test, expect } from '@playwright/test';

test('should send feedback form successfully', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('footer-feedback-link').click();
  await page.getByTestId('title-herr').check();
  await page.getByTestId('name-input').click();
  await page.getByTestId('name-input').fill('Nils');
  await page.getByTestId('name-input').press('Tab');
  await page.getByTestId('email-input').fill('nils@mail.de');
  await page.getByTestId('email-input').press('Tab');
  await page.getByTestId('phone-input').fill('015120178801');
  await page.getByTestId('country-select').selectOption('DE');
  await page.getByTestId('order-date-input').fill('2016-03-17');
  await page.getByTestId('order-reason-select').selectOption('test');
  await page.getByTestId('delivery-satisfaction-range').fill('10');
  await page.getByTestId('product-satisfaction-range').fill('10');
  await page.getByTestId('shop-satisfaction-range').fill('4');
  await page.getByTestId('satisfaction-5').check();
  await page.getByTestId('comment-textarea').click();
  await page.getByTestId('comment-textarea').fill('Das ist mein Feedback');
  await expect(page.getByRole('main')).toContainText('21/500 Zeichen');
  await page.getByTestId('photo-upload').setInputFiles('docs/npm-scripts.png');
  await page.getByTestId('captcha-input').click();
  const captchaCode = await page.getByTestId('captcha-code').textContent();
  await page.getByTestId('captcha-input').fill(captchaCode);
  await page.getByTestId('submit-button').click();
  await expect(page.locator('[id="1"]')).toContainText('Vielen Dank für Ihr Feedback! Ihre Bewertung wurde erfolgreich übermittelt.');
});