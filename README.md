# LumeFood QA — Material de Planejamento e Testes

> Documentação de QA e testes automatizados para o projeto **LumeFood** — clone do iFood para ensino de Quality Assurance.

---

## Estrutura do Projeto

```
lumefood-qa/
├── docs/
│   ├── 01-requisitos-do-sistema.md     # Requisitos funcionais, não funcionais e regras de negócio
│   ├── 02-funcionalidades-do-sistema.md # Detalhamento de cada funcionalidade e endpoints
│   ├── 03-plano-de-teste.md            # Estratégia, escopo, ferramentas e critérios
│   └── 04-casos-de-teste.md            # 33 casos de teste com pré-condições e resultados esperados
└── playwright/
    ├── playwright.config.ts            # Configuração do Playwright
    ├── package.json
    ├── fixtures/
    │   └── users.ts                    # Credenciais e dados do seed
    ├── pages/                          # Page Objects (padrão POM)
    │   ├── BasePage.ts
    │   ├── LoginPage.ts
    │   ├── RegisterPage.ts
    │   ├── HomePage.ts
    │   ├── RestaurantPage.ts
    │   ├── CartPage.ts
    │   ├── CheckoutPage.ts
    │   └── OrdersPage.ts
    └── tests/                          # Specs organizados por módulo
        ├── auth.spec.ts                # CT-001 a CT-007
        ├── restaurant.spec.ts          # CT-008 a CT-012
        ├── cart.spec.ts                # CT-013, CT-014, CT-017, CT-018
        └── checkout.spec.ts            # CT-019, CT-020, CT-023, CT-024
```

---

## Pré-requisitos

1. **Node.js** v18 ou superior
2. **LumeFood rodando** em `http://localhost:3000`
3. Banco de dados populado com o seed:
   ```bash
   cd ../lumefood
   npx prisma migrate reset --force
   npx tsx prisma/seed.ts
   npm run dev
   ```

---

## Instalação e Execução dos Testes

```bash
# Entrar na pasta do Playwright
cd lumefood-qa/playwright

# Instalar dependências
npm install

# Instalar os navegadores do Playwright
npx playwright install chromium

# Executar todos os testes
npx playwright test

# Executar com navegador visível (modo headed)
npx playwright test --headed

# Executar com interface gráfica interativa
npx playwright test --ui

# Executar apenas um arquivo de testes
npx playwright test tests/auth.spec.ts

# Gerar relatório HTML
npx playwright test --reporter=html
npx playwright show-report
```

---

## Credenciais para Testes

| Papel | E-mail | Senha |
|-------|--------|-------|
| Cliente | joao@lumefood.com | senha123 |
| Cliente | maria@lumefood.com | senha123 |
| Cliente | pedro@lumefood.com | senha123 |
| Admin (Bella Napoli) | admin.pizzaria@lumefood.com | admin123 |
| Admin (BurgerHouse) | admin.burguer@lumefood.com | admin123 |

**Cupom:** `LUMEFOOD10` → 10% de desconto

---

## Casos de Teste Automatizados

| Arquivo | Casos de Teste |
|---------|---------------|
| `auth.spec.ts` | CT-001, CT-002, CT-003, CT-004, CT-007 |
| `restaurant.spec.ts` | CT-008, CT-009, CT-010, CT-011, CT-012 |
| `cart.spec.ts` | CT-013, CT-014, CT-017, CT-018 |
| `checkout.spec.ts` | CT-019, CT-020, CT-023, CT-024 |

---

## Padrão Page Object Model (POM)

Todos os testes seguem o padrão **Page Object Model**:

- Cada página tem uma classe correspondente em `pages/`
- Os seletores e ações ficam encapsulados na classe, não nos testes
- Os testes focam apenas na **lógica de verificação** (asserts)
- A classe `BasePage` fornece utilitários compartilhados (toast, URL etc.)

```
Test File (spec)
    └── usa → Page Object
                 └── encapsula → seletores + ações na página
```
