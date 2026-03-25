import { Page, Locator } from '@playwright/test'
import { BasePage } from './BasePage'

/**
 * RegisterPage — Page Object para a página de cadastro (/register)
 */
export class RegisterPage extends BasePage {
  readonly nameInput: Locator
  readonly emailInput: Locator
  readonly passwordInput: Locator
  readonly submitButton: Locator

  constructor(page: Page) {
    super(page)
    this.nameInput = page.locator('input[name="name"]').or(page.locator('input[placeholder*="nome" i]'))
    this.emailInput = page.locator('input[type="email"]')
    this.passwordInput = page.locator('input[type="password"]')
    this.submitButton = page.locator('button[type="submit"]')
  }

  async navigate(): Promise<void> {
    await this.page.goto('/register')
  }

  async register(name: string, email: string, password: string): Promise<void> {
    await this.navigate()
    await this.nameInput.fill(name)
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.submitButton.click()
  }
}
