import { expect, type Locator, type Page } from '@playwright/test';
import { checkoutLocators } from '../locators/checkout.locators';

export interface CheckoutInformation {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage {
  readonly errorMessage: Locator;
  readonly summaryItems: Locator;
  readonly summaryItemNames: Locator;
  readonly confirmationMessage: Locator;

  constructor(private readonly page: Page) {
    this.errorMessage = page.locator(checkoutLocators.error);
    this.summaryItems = page.locator(checkoutLocators.summaryItems);
    this.summaryItemNames = page.locator(checkoutLocators.summaryItemNames);
    this.confirmationMessage = page.locator(checkoutLocators.confirmation);
  }

  async fillInformation(information: CheckoutInformation): Promise<void> {
    const firstName = this.page.locator(checkoutLocators.firstName);
    const lastName = this.page.locator(checkoutLocators.lastName);
    const postalCode = this.page.locator(checkoutLocators.postalCode);

    await expect(firstName).toBeVisible();
    await firstName.fill(information.firstName);
    await expect(lastName).toBeVisible();
    await lastName.fill(information.lastName);
    await expect(postalCode).toBeVisible();
    await postalCode.fill(information.postalCode);
  }

  async continueToOverview(): Promise<void> {
    const continueButton = this.page.locator(checkoutLocators.continue);
    await expect(continueButton).toBeVisible();
    await expect(continueButton).toBeEnabled();
    await continueButton.click();
  }

  async finishPurchase(): Promise<void> {
    const finishButton = this.page.locator(checkoutLocators.finish);
    await expect(finishButton).toBeVisible();
    await expect(finishButton).toBeEnabled();
    await finishButton.click();
    await expect(this.confirmationMessage).toBeVisible();
  }
}
