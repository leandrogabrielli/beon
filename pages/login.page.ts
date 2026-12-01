import { expect, type Page } from '@playwright/test';
import { loginLocators } from '../locators/login.locators';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/');
    await expect(this.page.locator(loginLocators.username)).toBeVisible();
    await expect(this.page.locator(loginLocators.password)).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    const usernameInput = this.page.locator(loginLocators.username);
    const passwordInput = this.page.locator(loginLocators.password);
    const submitButton = this.page.locator(loginLocators.submit);

    await expect(usernameInput).toBeVisible();
    await usernameInput.fill(username);
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill(password);
    await expect(submitButton).toBeEnabled();
    await submitButton.click();
  }

  get errorMessage() {
    return this.page.locator(loginLocators.error);
  }
}
