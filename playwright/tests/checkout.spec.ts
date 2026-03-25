import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { HomePage } from '../pages/HomePage'
import { CheckoutPage } from '../pages/CheckoutPage'
import { OrdersPage } from '../pages/OrdersPage'
import { USERS, DELIVERY_ADDRESS } from '../fixtures/users'

/**
 * Testes de Checkout e Pedidos
 *
 * Casos cobertos:
 * CT-019 Realizar pedido com dados válidos
 * CT-020 Tentar pedido sem endereço
 * CT-023 Listar pedidos do usuário
 * CT-024 Visualizar detalhes de um pedido
 */

async function doLogin(page: any) {
  const loginPage = new LoginPage(page)
  await loginPage.login(USERS.customer.email, USERS.customer.password)
  await page.waitForURL('/')
}

async function clearCart(page: any) {
  await page.request.delete('/api/carrinho')
}

async function addItemToCart(page: any) {
  // Adiciona um item via API diretamente para ser mais rápido e confiável
  // Primeiro busca o ID do restaurante Bella Napoli
  const restaurantsRes = await page.request.get('/api/restaurantes')
  const restaurants = await restaurantsRes.json()
  const bellaNapoli = restaurants.find((r: any) =>
    r.name.includes('Bella Napoli')
  )

  if (!bellaNapoli) throw new Error('Restaurante Bella Napoli não encontrado no seed')

  // Busca o cardápio
  const menuRes = await page.request.get(`/api/restaurantes/${bellaNapoli.id}/cardapio`)
  const categories = await menuRes.json()
  const firstItem = categories[0]?.items?.[0]

  if (!firstItem) throw new Error('Nenhum item no cardápio da Bella Napoli')

  // Adiciona ao carrinho
  await page.request.post('/api/carrinho/items', {
    data: { menuItemId: firstItem.id, quantity: 2 },
  })
}

test.describe('Checkout e Pedidos', () => {
  test.beforeEach(async ({ page }) => {
    await doLogin(page)
    await clearCart(page)
  })

  // CT-019
  test('CT-019 | Pedido completo cria pedido e redireciona para detalhes', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page)
    const ordersPage = new OrdersPage(page)

    // Monta o carrinho
    await addItemToCart(page)

    // Vai para o checkout
    await checkoutPage.navigate()
    await expect(page).toHaveURL('/checkout')

    // Preenche os dados e confirma
    await checkoutPage.placeOrder(DELIVERY_ADDRESS, 'PIX')

    // Deve redirecionar para a página de detalhes do pedido
    await expect(page).toHaveURL(/\/pedidos\/.+/, { timeout: 10_000 })

    // Página de detalhes deve exibir as informações corretas
    await expect(page.locator('text=BurgerHouse').or(page.locator('text=Bella Napoli'))).toBeVisible()
    await expect(page.locator('text=Aguardando confirmação')).toBeVisible()
    await expect(ordersPage.isTrackerVisible()).resolves.toBe(true)
  })

  // CT-020
  test('CT-020 | Pedido sem endereço exibe mensagem de erro', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page)

    await addItemToCart(page)
    await checkoutPage.navigate()

    // Clica em confirmar sem preencher o endereço
    await checkoutPage.confirm()

    // Deve permanecer no checkout
    await expect(page).toHaveURL('/checkout')

    // Mensagem de erro deve aparecer
    const errorMsg = page.locator('text=endereço').or(
      page.locator('text=Informe o endereço')
    )
    await expect(errorMsg.first()).toBeVisible({ timeout: 5000 })
  })

  // CT-023
  test('CT-023 | Página /pedidos exibe lista de pedidos do usuário', async ({ page }) => {
    const ordersPage = new OrdersPage(page)

    await ordersPage.navigate()

    // joao@lumefood.com tem pedidos no seed
    await expect(ordersPage.pageTitle).toBeVisible()
    const count = await ordersPage.getOrderCount()
    expect(count).toBeGreaterThan(0)

    // Cada pedido deve ter botão "Ver detalhes"
    await expect(
      page.locator('button', { hasText: 'Ver detalhes →' }).first()
    ).toBeVisible()
  })

  // CT-024
  test('CT-024 | Detalhes do pedido exibem itens, valores e tracker de status', async ({ page }) => {
    const ordersPage = new OrdersPage(page)

    await ordersPage.navigate()
    await ordersPage.openFirstOrder()

    // Deve navegar para /pedidos/[id]
    await expect(page).toHaveURL(/\/pedidos\/.+/)

    // Tracker deve estar visível
    await expect(page.locator('text=Acompanhe seu pedido')).toBeVisible()

    // Itens do pedido devem estar visíveis
    await expect(page.locator('text=Itens do pedido')).toBeVisible()

    // Endereço e forma de pagamento devem estar visíveis
    await expect(page.locator('text=📍')).toBeVisible()
  })
})
