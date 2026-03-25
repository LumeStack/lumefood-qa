/**
 * Dados de teste — credenciais e informações do seed
 */

export const USERS = {
  customer: {
    name: 'João',
    email: 'joao@lumefood.com',
    password: 'senha123',
  },
  customer2: {
    name: 'Maria',
    email: 'maria@lumefood.com',
    password: 'senha123',
  },
  adminPizzaria: {
    email: 'admin.pizzaria@lumefood.com',
    password: 'admin123',
  },
  adminBurguer: {
    email: 'admin.burguer@lumefood.com',
    password: 'admin123',
  },
} as const

export const RESTAURANTS = {
  bellaNapoli: {
    name: 'Bella Napoli Pizza',
    isOpen: true,
  },
  pizzaExpress: {
    name: 'Pizza Express',
    isOpen: false,
  },
  burgerHouse: {
    name: 'BurgerHouse',
    isOpen: true,
  },
} as const

export const COUPONS = {
  valid: 'LUMEFOOD10',
  invalid: 'CUPOMINVALIDO',
} as const

export const DELIVERY_ADDRESS = 'Rua das Flores, 123, Apto 4B, São Paulo'
