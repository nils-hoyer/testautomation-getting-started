import { test, expect } from '@playwright/test';

test('should add product to basket', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Anzughose Anzughose hosen 79.' }).click();
  await page.getByTestId('product-size-m').click();
  await page.getByTestId('product-add-button').click();
  await expect(page.locator('[id="1"]')).toContainText('Anzughose wurde zum Warenkorb hinzugefügt');
  await expect(page.getByTestId('basket-icon').locator('div')).toContainText('1 Artikel im Warenkorb, Warenkorb anzeigen');
  await page.getByTestId('basket-icon').click();
  await expect(page.locator('h2')).toContainText('Anzughose');
});

test('should not add product to basket without size selection', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Anzughose Anzughose hosen 79.' }).click();
  expect(page.getByTestId('product-add-button')).toBeDisabled();
});

test('should show product data', async ({ page }) => {
  await page.goto('/products/b55918cf-e8ad-4791-9825-1d0693d3f68f');
  const productImageSize = await page.getByTestId('product-image').evaluate(element => ({
    width: (element).naturalWidth,
    height: (element).naturalHeight,
  }));
  expect(productImageSize).toEqual({
    width: 1080,
    height: 1080,
  });
  const {width, height} = await page.getByTestId('product-image').boundingBox();
  expect({width, height}).toEqual({
    width: 757,
    height: 757,
  });
  expect(page.getByTestId('product-title')).toHaveText('Anzughose');
  expect(page.getByTestId('product-price')).toHaveText('79,00 €');
  expect(page.getByTestId('product-description')).toHaveText('Eine elegante Anzughose. Perfekt für geschäftliche Anlässe oder besondere Events. Maßgeschneidert für eine schlanke, professionelle Passform. Das zeitlose Design macht sie zu einem Kleiderschrank-Essential.');
  expect(page.getByTestId('product-size-m')).toHaveText('M');
  expect(page.getByTestId('product-size-l')).toHaveText('L');
  expect(page.getByTestId('product-size-xl')).toHaveText('XL');
});
