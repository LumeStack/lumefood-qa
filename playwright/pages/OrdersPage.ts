import { Page, Locator } from '@playwright/test'
import { BasePage } from './BasePage'

/**
 * OrdersPage — Page Object para lista de pedidos (/pedidos)
 * e detalhes de pedido (/pedidos/[id])
 */
export class OrdersPage extends BasePage {
  readonly pageTitle: Locator
  readonly orderCards: Locator
  readonly emptyState: Locator

  constructor(page: Page) {
    super(page)
    this.pageTitle = page.locator('h1', { hasText: 'Meus pedidos' })
    this.orderCards = page.locator('button', { hasText: 'Ver detalhes' })
    this.emptyState = page.locator('text=Você ainda não fez nenhum pedido')
  }

  async navigate(): Promise<void> {
    await this.page.goto('/pedidos')
  }

  /** Retorna o número de pedidos visíveis */
  async getOrderCount(): Promise<number> {
    return this.orderCards.count()
  }

  /** Clica em "Ver detalhes" do primeiro pedido */
  async openFirstOrder(): Promise<void> {
    await this.orderCards.first().click()
  }

  /** Clica em "Ver detalhes" do pedido de um restaurante específico */
  async openOrderByRestaurant(restaurantName: string): Promise<void> {
    const card = this.page.locator('div', { hasText: restaurantName }).first()
    await card.locator('button', { hasText: 'Ver detalhes' }).click()
  }

  // ── Detalhes do pedido (/pedidos/[id]) ──────────────────────────────────

  /** Retorna o status atual do pedido */
  async getCurrentStatus(): Promise<string> {
    const statusBadge = this.page.locator('span').filter({ hasText: /confirmação|confirmado|preparo|entrega|entregue|cancelado/i }).first()
    return (await statusBadge.textContent()) ?? ''
  }

  /** Verifica se um item está listado nos detalhes do pedido */
  async hasItem(itemName: string): Promise<boolean> {
    return this.page.locator(`text=${itemName}`).isVisible()
  }

  /** Retorna o total exibido nos detalhes */
  async getTotal(): Promise<string> {
    const totalRow = this.page.locator('text=Total').last()
    const parent = totalRow.locator('../..')
    return (await parent.locator('span').last().textContent()) ?? ''
  }

  /** Verifica se o tracker de status está visível */
  async isTrackerVisible(): Promise<boolean> {
    return this.page.locator('text=Acompanhe seu pedido').isVisible()
  }

  /** Volta para a lista de pedidos */
  async goBack(): Promise<void> {
    await this.page.locator('button', { hasText: '← Meus pedidos' }).click()
  }
}
