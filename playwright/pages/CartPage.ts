import { Page, Locator } from '@playwright/test'
import { BasePage } from './BasePage'

/**
 * CartPage — Page Object para a página do carrinho (/carrinho)
 */
export class CartPage extends BasePage {
  readonly checkoutButton: Locator
  readonly clearCartButton: Locator
  readonly couponInput: Locator
  readonly applyCouponButton: Locator
  readonly totalText: Locator
  readonly emptyCartMessage: Locator

  constructor(page: Page) {
    super(page)
    this.checkoutButton = page.locator('a[href="/checkout"]').or(
      page.locator('button', { hasText: /finalizar/i })
    )
    this.clearCartButton = page.locator('button', { hasText: /limpar/i })
    this.couponInput = page.locator('input[placeholder*="cupom" i]').or(
      page.locator('input[placeholder*="código" i]')
    )
    this.applyCouponButton = page.locator('button', { hasText: /aplicar/i })
    this.totalText = page.locator('text=Total').locator('..').locator('span').last()
    this.emptyCartMessage = page.locator('text=carrinho está vazio').or(
      page.locator('text=Seu carrinho está vazio')
    )
  }

  async navigate(): Promise<void> {
    await this.page.goto('/carrinho')
  }

  /** Incrementa a quantidade de um item pelo nome */
  async incrementItem(itemName: string): Promise<void> {
    const row = this.page.locator('div', { hasText: itemName }).last()
    await row.locator('button', { hasText: '+' }).click()
  }

  /** Decrementa a quantidade de um item pelo nome */
  async decrementItem(itemName: string): Promise<void> {
    const row = this.page.locator('div', { hasText: itemName }).last()
    await row.locator('button', { hasText: '-' }).click()
  }

  /** Remove um item do carrinho pelo nome */
  async removeItem(itemName: string): Promise<void> {
    const row = this.page.locator('div', { hasText: itemName }).last()
    await row.locator('button', { hasText: /remover/i }).click()
  }

  /** Aplica um cupom de desconto */
  async applyCoupon(code: string): Promise<void> {
    await this.couponInput.fill(code)
    await this.applyCouponButton.click()
  }

  /** Retorna o texto do total */
  async getTotal(): Promise<string> {
    const totalSection = this.page.locator('text=Total').last()
    const parent = totalSection.locator('../..')
    return (await parent.locator('span').last().textContent()) ?? ''
  }

  /** Verifica se o desconto está sendo exibido */
  async isDiscountVisible(): Promise<boolean> {
    return this.page.locator('text=Desconto').or(
      this.page.locator('text=desconto')
    ).isVisible()
  }

  /** Retorna o número de itens no carrinho */
  async getItemCount(): Promise<number> {
    return this.page.locator('div[role="listitem"]').or(
      this.page.locator('text=×').locator('..')
    ).count()
  }
}
