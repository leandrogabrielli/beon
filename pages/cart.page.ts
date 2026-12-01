import { expect, type Locator, type Page } from '@playwright/test';
import { cartLocators } from '../locators/cart.locators';

export interface CartItem {
  name: string;
  quantity: number;
}

export class CartPage {
  readonly items: Locator;

  constructor(private readonly page: Page) {
    this.items = page.locator(cartLocators.items);
  }

  async readItems(): Promise<CartItem[]> {
    const names = await this.page.locator(cartLocators.itemName).allTextContents();
    const quantities = await this.page.locator(cartLocators.itemQuantity).allTextContents();
    if (names.length !== quantities.length) {
      throw new Error('Cart item names and quantities are not aligned.');
    }

    return names.map((name, index) => ({
      name,
      quantity: Number(quantities[index]),
    }));
  }

  async checkout(): Promise<void> {
    const checkoutButton = this.page.locator(cartLocators.checkout);
    await expect(this.items).toHaveCount(2);
    await expect(checkoutButton).toBeVisible();
    await expect(checkoutButton).toBeEnabled();
    await checkoutButton.click();
    await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
  }
}
