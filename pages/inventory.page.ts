import { expect, type Locator, type Page } from '@playwright/test';
import { inventoryLocators } from '../locators/inventory.locators';

export class InventoryPage {
  readonly addButtons: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;

  constructor(private readonly page: Page) {
    this.addButtons = page.locator(inventoryLocators.addButtons);
    this.items = page.locator(inventoryLocators.items);
    this.itemNames = page.locator(inventoryLocators.itemNames);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.page.locator(inventoryLocators.heading)).toHaveText('Products');
  }

  async addFirstItems(count: number): Promise<string[]> {
    const availableCount = await this.items.count();
    if (!Number.isInteger(count) || count < 1 || count > availableCount) {
      throw new RangeError(`Cannot add ${count} items from ${availableCount} available products.`);
    }

    const names = (await this.itemNames.allTextContents()).slice(0, count);
    for (let index = 0; index < count; index += 1) {
      const addButton = this.items.nth(index).locator(inventoryLocators.addButtons);
      await expect(addButton).toBeVisible();
      await expect(addButton).toBeEnabled();
      await addButton.click();
      await expect(addButton).toBeHidden();
    }

    return names;
  }

  async openCart(): Promise<void> {
    const cartLink = this.page.locator(inventoryLocators.cartLink);
    await expect(cartLink).toBeVisible();
    await cartLink.click();
    await expect(this.page).toHaveURL(/\/cart\.html$/);
  }

  async cartBadgeCount(): Promise<number> {
    const badge = this.page.locator(inventoryLocators.cartBadge);
    await expect(badge).toBeVisible();
    return Number(await badge.innerText());
  }
}
