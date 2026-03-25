import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'
import { HomePage } from '../pages/HomePage'
import { USERS } from '../fixtures/users'

/**
 * Testes de Autenticação
 *
 * Casos cobertos:
 * CT-001 Login com credenciais válidas
 * CT-002 Login com senha incorreta
 * CT-003 Login com e-mail não cadastrado
 * CT-004 Login com campos em branco
 * CT-007 Acesso a rota protegida sem autenticação
 */

test.describe('Autenticação', () => {
  // CT-001
  test('CT-001 | Login com credenciais válidas redireciona para a home', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const homePage = new HomePage(page)

    await loginPage.login(USERS.customer.email, USERS.customer.password)

    await expect(page).toHaveURL('/')
    await expect(page.locator(`text=${USERS.customer.name}`)).toBeVisible()
  })

  // CT-002
  test('CT-002 | Login com senha incorreta exibe mensagem de erro', async ({ page }) => {
    const loginPage = new LoginPage(page)

    await loginPage.navigate()
    await loginPage.fillEmail(USERS.customer.email)
    await loginPage.fillPassword('senha_errada_123')
    await loginPage.submit()

    // Deve permanecer na página de login
    await expect(page).toHaveURL('/login')

    // Deve exibir mensagem de erro
    const errorMsg = page.locator('text=E-mail ou senha incorretos').or(
      page.locator('[role="alert"]')
    )
    await expect(errorMsg.first()).toBeVisible()
  })

  // CT-003
  test('CT-003 | Login com e-mail não cadastrado exibe mensagem de erro', async ({ page }) => {
    const loginPage = new LoginPage(page)

    await loginPage.login('naocadastrado@teste.com', 'qualquersenha')

    await expect(page).toHaveURL('/login')
    const errorMsg = page.locator('text=E-mail ou senha incorretos').or(
      page.locator('[role="alert"]')
    )
    await expect(errorMsg.first()).toBeVisible()
  })

  // CT-004
  test('CT-004 | Login com campos em branco não submete o formulário', async ({ page }) => {
    const loginPage = new LoginPage(page)

    await loginPage.navigate()
    await loginPage.submit()

    // Deve permanecer na página de login (validação HTML5 bloqueia o envio)
    await expect(page).toHaveURL('/login')
  })

  // CT-007
  test('CT-007 | Acesso a /pedidos sem autenticação redireciona para /login', async ({ page }) => {
    await page.goto('/pedidos')

    await expect(page).toHaveURL('/login')
  })

  test('CT-007b | Acesso a /carrinho sem autenticação redireciona para /login', async ({ page }) => {
    await page.goto('/carrinho')

    await expect(page).toHaveURL('/login')
  })

  test('CT-007c | Acesso a /checkout sem autenticação redireciona para /login', async ({ page }) => {
    await page.goto('/checkout')

    await expect(page).toHaveURL('/login')
  })
})
