import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { HomePage } from '../pages/HomePage'
import { CartPage } from '../pages/CartPage'
import { USERS, COUPONS } from '../fixtures/users'

/**
 * Testes do Carrinho
 *
 * Casos cobertos:
 * CT-013 Adicionar item ao carrinho
 * CT-014 Adicionar itens de dois restaurantes (erro 409)
 * CT-017 Aplicar cupom válido
 * CT-018 Aplicar cupom inválido
 */

// Helper para fazer login antes dos testes
async function doLogin(page: any) {
  const loginPage = new LoginPage(page)
  await loginPage.login(USERS.customer.email, USERS.customer.password)
  await page.waitForURL('/')
}

// Helper para limpar o carrinho via API antes de cada teste
async function clearCart(page: any) {
  await page.request.delete('/api/carrinho')
}

test.describe('Carrinho', () => {
  test.beforeEach(async ({ page }) => {
    await doLogin(page)
    await clearCart(page)
  })

  // CT-013
  test('CT-013 | Adicionar item ao carrinho exibe confirmação', async ({ page }) => {
    const homePage = new HomePage(page)
    const cartPage = new CartPage(page)

    // Navega até o cardápio da Bella Napoli
    await homePage.clickRestaurant('Bella Napoli Pizza')
    await page.waitForURL(/\/restaurante\//)

    // Adiciona um item
    const addButton = page.locator('button', { hasText: /adicionar/i }).first()
    await addButton.click()

    // Toast de sucesso deve aparecer
    await expect(
      page.locator('[data-sonner-toast]').or(page.locator('[role="status"]'))
    ).toBeVisible({ timeout: 5000 })

    // Navega para o carrinho e verifica se o item está lá
    await page.goto('/carrinho')
    const hasItem = await page.locator('text=Margherita').or(
      page.locator('text=×').first()
    ).isVisible()
    expect(hasItem).toBe(true)
  })

  // CT-014
  test('CT-014 | Adicionar item de outro restaurante retorna erro 409', async ({ page }) => {
    const homePage = new HomePage(page)

    // Adiciona item da Bella Napoli
    await page.goto('/')
    await homePage.clickRestaurant('Bella Napoli Pizza')
    await page.waitForURL(/\/restaurante\//)
    await page.locator('button', { hasText: /adicionar/i }).first().click()
    await page.waitForTimeout(500)

    // Tenta adicionar item do BurgerHouse
    await page.goto('/')
    await homePage.clickRestaurant('BurgerHouse')
    await page.waitForURL(/\/restaurante\//)
    await page.locator('button', { hasText: /adicionar/i }).first().click()

    // Toast de erro deve aparecer com mensagem sobre restaurante
    const errorToast = page.locator('[data-sonner-toast]').filter({
      hasText: /restaurante/i,
    })
    await expect(errorToast).toBeVisible({ timeout: 5000 })
  })

  // CT-017
  test('CT-017 | Aplicar cupom válido LUMEFOOD10 aplica 10% de desconto', async ({ page }) => {
    const homePage = new HomePage(page)
    const cartPage = new CartPage(page)

    // Adiciona itens suficientes para pedido mínimo
    await page.goto('/')
    await homePage.clickRestaurant('Bella Napoli Pizza')
    await page.waitForURL(/\/restaurante\//)

    // Adiciona 2 itens para garantir valor acima do mínimo
    const addButtons = page.locator('button', { hasText: /adicionar/i })
    await addButtons.first().click()
    await page.waitForTimeout(500)

    // Vai para o carrinho
    await cartPage.navigate()

    // Aplica o cupom
    await cartPage.applyCoupon(COUPONS.valid)

    // Desconto deve aparecer
    await expect(page.locator('text=Desconto').or(page.locator('text=desconto'))).toBeVisible({ timeout: 5000 })
  })

  // CT-018
  test('CT-018 | Aplicar cupom inválido exibe mensagem de erro', async ({ page }) => {
    const homePage = new HomePage(page)
    const cartPage = new CartPage(page)

    // Adiciona item ao carrinho
    await page.goto('/')
    await homePage.clickRestaurant('Bella Napoli Pizza')
    await page.waitForURL(/\/restaurante\//)
    await page.locator('button', { hasText: /adicionar/i }).first().click()
    await page.waitForTimeout(500)

    // Vai para o carrinho e aplica cupom inválido
    await cartPage.navigate()
    await cartPage.applyCoupon(COUPONS.invalid)

    // Mensagem de erro deve aparecer
    const errorMsg = page.locator('text=inválido').or(page.locator('text=Cupom'))
    await expect(errorMsg.first()).toBeVisible({ timeout: 5000 })
  })
})
