import { Page, Locator } from '@playwright/test'
import { BasePage } from './BasePage'

/**
 * LoginPage — Page Object para a página de login (/login)
 */
export class LoginPage extends BasePage {
  readonly emailInput: Locator
  readonly passwordInput: Locator
  readonly submitButton: Locator
  readonly registerLink: Locator

  constructor(page: Page) {
    super(page)
    this.emailInput = page.locator('input[type="email"]')
    this.passwordInput = page.locator('input[type="password"]')
    this.submitButton = page.locator('button[type="submit"]')
    this.registerLink = page.locator('a[href="/register"]')
  }

  async navigate(): Promise<void> {
    await this.page.goto('/login')
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email)
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password)
  }

  async submit(): Promise<void> {
    await this.submitButton.click()
  }

  /**
   * Executa o fluxo completo de login
   */
  async login(email: string, password: string): Promise<void> {
    await this.navigate()
    await this.fillEmail(email)
    await this.fillPassword(password)
    await this.submit()
  }

  async getErrorMessage(): Promise<string> {
    const error = this.page.locator('text=E-mail ou senha incorretos').or(
      this.page.locator('[role="alert"]')
    )
    await error.waitFor({ timeout: 5000 })
    return (await error.first().textContent()) ?? ''
  }
}
