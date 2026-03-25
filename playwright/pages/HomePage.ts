import { Page, Locator } from '@playwright/test'
import { BasePage } from './BasePage'

/**
 * HomePage — Page Object para a página inicial (/)
 * Exibe a listagem de restaurantes com filtros e busca
 */
export class HomePage extends BasePage {
  readonly searchInput: Locator
  readonly restaurantCards: Locator
  readonly logoutButton: Locator
  readonly cartLink: Locator
  readonly pedidosLink: Locator

  constructor(page: Page) {
    super(page)
    this.searchInput = page.locator('input[placeholder*="buscar" i]').or(
      page.locator('input[placeholder*="search" i]')
    )
    this.restaurantCards = page.locator('[data-testid="restaurant-card"]').or(
      page.locator('a[href^="/restaurante/"]')
    )
    this.logoutButton = page.locator('button', { hasText: 'Sair' })
    this.cartLink = page.locator('a[href="/carrinho"]')
    this.pedidosLink = page.locator('a[href="/pedidos"]')
  }

  async navigate(): Promise<void> {
    await this.page.goto('/')
  }

  /** Retorna o número de restaurantes visíveis */
  async getRestaurantCount(): Promise<number> {
    return this.restaurantCards.count()
  }

  /** Clica no card de um restaurante pelo nome */
  async clickRestaurant(name: string): Promise<void> {
    await this.page.locator('a', { hasText: name }).first().click()
  }

  /** Filtra restaurantes por categoria */
  async filterByCategory(category: string): Promise<void> {
    await this.page.locator('button', { hasText: category }).first().click()
  }

  /** Busca um restaurante pelo nome */
  async search(query: string): Promise<void> {
    await this.searchInput.fill(query)
  }

  /** Retorna o nome do usuário logado exibido no header */
  async getLoggedUserName(): Promise<string> {
    const userEl = this.page.locator('text=João').or(
      this.page.locator('text=Maria').or(
        this.page.locator('text=Pedro')
      )
    )
    return (await userEl.first().textContent()) ?? ''
  }

  async logout(): Promise<void> {
    await this.logoutButton.click()
  }

  /** Verifica se o restaurante está marcado como fechado */
  async isRestaurantClosed(name: string): Promise<boolean> {
    const card = this.page.locator('div', { hasText: name }).first()
    const closedBadge = card.locator('text=Fechado').or(card.locator('text=fechado'))
    return closedBadge.isVisible()
  }
}
