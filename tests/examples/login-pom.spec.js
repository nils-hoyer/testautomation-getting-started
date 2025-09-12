import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login-page';

test('should login successfully', async ({ page }) => {
  //GIVEN
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  
  //WHEN
  await loginPage.login('max@mail.de', '12345');
  await page.getByTestId('user-menu-logout').click();
  await page.getByTestId('login-icon').click();
  await page.getByTestId('login-icon').click();
  await page.getByTestId('login-icon').click();
  await page.getByTestId('auth-tab-registration').click();
  await page.getByRole('button', { name: 'Konto erstellen' }).click();

  //THEN
  await expect(loginPage.header.containerUserAvatar).toContainText('MM');
});
