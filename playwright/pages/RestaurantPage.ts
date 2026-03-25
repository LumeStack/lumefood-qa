import { Page, Locator } from '@playwright/test'
import { BasePage } from './BasePage'

/**
 * RestaurantPage — Page Object para a página do restaurante (/restaurante/[id])
 * Exibe as informações do restaurante e seu cardápio
 */
export class RestaurantPage extends BasePage {
  readonly restaurantName: Locator
  readonly menuItems: Locator

  constructor(page: Page) {
    super(page)
    this.restaurantName = page.locator('h1').first()
    this.menuItems = page.locator('h3')
  }

  /** Clica no botão "Adicionar" de um item pelo nome */
  async addItemToCart(itemName: string): Promise<void> {
    const itemCard = this.page.locator('div', { hasText: itemName }).last()
    const addButton = itemCard.locator('button', { hasText: /adicionar/i })
    await addButton.click()
  }

  /** Retorna o nome do restaurante exibido no banner */
  async getRestaurantName(): Promise<string> {
    return (await this.restaurantName.textContent()) ?? ''
  }

  /** Retorna a lista de nomes dos itens do cardápio visíveis */
  async getMenuItemNames(): Promise<string[]> {
    const items = this.page.locator('h3')
    const count = await items.count()
    const names: string[] = []
    for (let i = 0; i < count; i++) {
      const text = await items.nth(i).textContent()
      if (text) names.push(text.trim())
    }
    return names
  }
}
