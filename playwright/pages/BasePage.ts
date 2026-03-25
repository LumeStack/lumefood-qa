import { Page } from '@playwright/test'

/**
 * BasePage — classe base para todos os Page Objects
 * Contém métodos utilitários compartilhados entre páginas
 */
export class BasePage {
  constructor(protected page: Page) {}

  /** Aguarda o toast de sucesso aparecer e retorna seu texto */
  async getSuccessToast(): Promise<string> {
    const toast = this.page.locator('[data-sonner-toast][data-type="success"]')
    await toast.waitFor({ timeout: 5000 })
    return (await toast.textContent()) ?? ''
  }

  /** Aguarda o toast de erro aparecer e retorna seu texto */
  async getErrorToast(): Promise<string> {
    const toast = this.page.locator('[data-sonner-toast][data-type="error"]')
    await toast.waitFor({ timeout: 5000 })
    return (await toast.textContent()) ?? ''
  }

  /** Retorna a URL atual */
  getCurrentUrl(): string {
    return this.page.url()
  }

  /** Aguarda navegação para uma URL específica */
  async waitForUrl(urlPattern: string | RegExp): Promise<void> {
    await this.page.waitForURL(urlPattern, { timeout: 10_000 })
  }
}
