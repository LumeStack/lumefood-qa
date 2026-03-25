import { Page, Locator } from '@playwright/test'
import { BasePage } from './BasePage'

/**
 * CheckoutPage — Page Object para a página de checkout (/checkout)
 */
export class CheckoutPage extends BasePage {
  readonly addressInput: Locator
  readonly confirmButton: Locator

  constructor(page: Page) {
    super(page)
    this.addressInput = page.locator('textarea[id="address"]').or(
      page.locator('textarea[placeholder*="Rua" i]')
    )
    this.confirmButton = page.locator('button[type="submit"]')
  }

  async navigate(): Promise<void> {
    await this.page.goto('/checkout')
  }

  async fillAddress(address: string): Promise<void> {
    await this.addressInput.fill(address)
  }

  /** Seleciona a forma de pagamento pelo label */
  async selectPaymentMethod(method: 'PIX' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'CASH'): Promise<void> {
    const labels: Record<string, string> = {
      PIX: 'PIX',
      CREDIT_CARD: 'Cartão de crédito',
      DEBIT_CARD: 'Cartão de débito',
      CASH: 'Dinheiro',
    }
    await this.page.locator('button', { hasText: labels[method] }).click()
  }

  async confirm(): Promise<void> {
    await this.confirmButton.click()
  }

  /** Retorna o texto do botão de confirmação (inclui o total) */
  async getConfirmButtonText(): Promise<string> {
    return (await this.confirmButton.textContent()) ?? ''
  }

  /**
   * Executa o fluxo completo de checkout
   */
  async placeOrder(address: string, paymentMethod: 'PIX' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'CASH' = 'PIX'): Promise<void> {
    await this.fillAddress(address)
    await this.selectPaymentMethod(paymentMethod)
    await this.confirm()
  }
}
