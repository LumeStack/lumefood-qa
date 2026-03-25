import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { HomePage } from '../pages/HomePage'
import { RestaurantPage } from '../pages/RestaurantPage'
import { USERS, RESTAURANTS } from '../fixtures/users'

/**
 * Testes de Restaurantes
 *
 * Casos cobertos:
 * CT-008 Listar restaurantes na home
 * CT-009 Filtrar restaurantes por categoria
 * CT-010 Buscar restaurante por nome
 * CT-011 Visualizar cardápio de restaurante aberto
 * CT-012 Verificar indicador de restaurante fechado
 */

test.describe('Restaurantes', () => {
  test.beforeEach(async ({ page }) => {
    // Os endpoints de restaurante são públicos — não precisa de login
    await page.goto('/')
  })

  // CT-008
  test('CT-008 | Home exibe lista de restaurantes com informações', async ({ page }) => {
    const homePage = new HomePage(page)

    // Deve haver pelo menos 6 restaurantes (quantidade do seed)
    const count = await homePage.getRestaurantCount()
    expect(count).toBeGreaterThanOrEqual(6)

    // Verifica que os principais restaurantes estão visíveis
    await expect(page.locator('text=Bella Napoli Pizza')).toBeVisible()
    await expect(page.locator('text=BurgerHouse')).toBeVisible()
    await expect(page.locator('text=Sushi Zen')).toBeVisible()
  })

  // CT-009
  test('CT-009 | Filtro por categoria "Pizza" exibe apenas restaurantes de pizza', async ({ page }) => {
    const homePage = new HomePage(page)

    await homePage.filterByCategory('Pizza')

    // Restaurantes de pizza devem aparecer
    await expect(page.locator('text=Bella Napoli Pizza')).toBeVisible()
    await expect(page.locator('text=Pizza Express')).toBeVisible()

    // Restaurantes de outras categorias devem sumir
    await expect(page.locator('text=BurgerHouse')).not.toBeVisible()
    await expect(page.locator('text=Sushi Zen')).not.toBeVisible()
  })

  // CT-010
  test('CT-010 | Busca por "Sushi" filtra restaurantes corretamente', async ({ page }) => {
    const homePage = new HomePage(page)

    await homePage.search('Sushi')

    await expect(page.locator('text=Sushi Zen')).toBeVisible()
    await expect(page.locator('text=Bella Napoli Pizza')).not.toBeVisible()
  })

  // CT-011
  test('CT-011 | Cardápio do restaurante exibe itens agrupados por categoria', async ({ page }) => {
    const homePage = new HomePage(page)
    const restaurantPage = new RestaurantPage(page)

    await homePage.clickRestaurant(RESTAURANTS.bellaNapoli.name)

    // Verifica nome do restaurante no banner
    await expect(page.locator(`text=${RESTAURANTS.bellaNapoli.name}`).first()).toBeVisible()

    // Verifica que há itens no cardápio
    const menuItems = await restaurantPage.getMenuItemNames()
    expect(menuItems.length).toBeGreaterThan(0)

    // Verifica que o botão de adicionar está presente
    await expect(page.locator('button', { hasText: /adicionar/i }).first()).toBeVisible()
  })

  // CT-012
  test('CT-012 | Restaurante fechado exibe indicador visual', async ({ page }) => {
    // Pizza Express está com isOpen = false no seed
    await expect(page.locator('text=Pizza Express')).toBeVisible()

    // Verifica indicador de fechado próximo ao card do Pizza Express
    const pizzaExpressArea = page.locator('div', { hasText: 'Pizza Express' }).first()
    const closedIndicator = pizzaExpressArea.locator('text=Fechado').or(
      pizzaExpressArea.locator('text=fechado')
    )
    await expect(closedIndicator).toBeVisible()
  })
})
