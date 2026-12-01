import { test, expect } from '../../fixtures/ui.fixture';
import { checkoutCustomer, saucedemoCredentials } from '../../fixtures/data/saucedemo.data';
import type { CartPage } from '../../pages/cart.page';
import type { InventoryPage } from '../../pages/inventory.page';

async function openCheckout(
  inventoryPage: InventoryPage,
  cartPage: CartPage,
): Promise<string[]> {
  const expectedItemNames = await inventoryPage.addFirstItems(2);
  expect(new Set(expectedItemNames).size).toBe(2);
  expect(await inventoryPage.cartBadgeCount()).toBe(2);

  await inventoryPage.openCart();
  await expect(cartPage.items).toHaveCount(2);
  expect(await cartPage.readItems()).toEqual(
    expectedItemNames.map((name) => ({ name, quantity: 1 })),
  );
  await cartPage.checkout();

  return expectedItemNames;
}

test.describe('SauceDemo checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(saucedemoCredentials.username, saucedemoCredentials.password);
    await inventoryPage.expectLoaded();
  });

  test('checks out with two distinct products', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const expectedItemNames = await openCheckout(inventoryPage, cartPage);

    await checkoutPage.fillInformation(checkoutCustomer);
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.summaryItems).toHaveCount(2);
    await expect(checkoutPage.summaryItemNames).toHaveText(expectedItemNames);

    await checkoutPage.finishPurchase();
    await expect(checkoutPage.confirmationMessage).toHaveText('Thank you for your order!');
  });

  test('requires a first name before checkout can continue', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await openCheckout(inventoryPage, cartPage);
    await checkoutPage.fillInformation({
      ...checkoutCustomer,
      firstName: '',
    });
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
    await expect(checkoutPage.summaryItems).toHaveCount(0);
  });
});
