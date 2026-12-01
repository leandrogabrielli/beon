import { test, expect } from '../../fixtures/ui.fixture';
import {
  invalidSaucedemoCredentials,
  saucedemoCredentials,
} from '../../fixtures/data/saucedemo.data';

test.describe('SauceDemo login', () => {
  test('logs in with a valid user', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(saucedemoCredentials.username, saucedemoCredentials.password);

    await inventoryPage.expectLoaded();
    await expect(loginPage.errorMessage).toBeHidden();
  });

  test('shows an error for invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(
      invalidSaucedemoCredentials.username,
      invalidSaucedemoCredentials.password,
    );

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service',
    );
    await expect(loginPage.errorMessage).toBeVisible();
  });
});
