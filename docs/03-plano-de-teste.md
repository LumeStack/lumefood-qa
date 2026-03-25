# Plano de Teste — LumeFood

> **Projeto:** LumeFood — Clone do iFood para ensino de QA
> **Versão:** 1.0
> **Data:** Março 2026
> **Elaborado por:** LumeStack

---

## 1. Introdução

### 1.1 Objetivo
Este plano de teste define a estratégia, escopo, abordagem e recursos necessários para garantir a qualidade do sistema LumeFood. O objetivo é validar que o sistema se comporta conforme os requisitos especificados, identificar defeitos antes de disponibilizar o sistema ao usuário final e assegurar que as regras de negócio estão corretamente implementadas.

### 1.2 Público-alvo
Este documento é destinado a testadores, desenvolvedores e gestores que participam do projeto LumeFood.

### 1.3 Referências
- `01-requisitos-do-sistema.md`
- `02-funcionalidades-do-sistema.md`
- `04-casos-de-teste.md`

---

## 2. Escopo

### 2.1 O que será testado

| Módulo | Tipo de Teste |
|--------|---------------|
| Autenticação (login, cadastro, logout) | Manual + Automação E2E |
| Listagem e busca de restaurantes | Manual + API |
| Cardápio do restaurante | Manual + API |
| Carrinho (adicionar, editar, remover, cupom) | Manual + Automação E2E |
| Checkout e criação de pedido | Manual + Automação E2E |
| Histórico e detalhes de pedidos | Manual + API |
| Avaliação de pedidos | Manual + API |
| Painel Admin (cardápio e pedidos) | Manual + API |
| Regras de negócio (boundary tests) | Manual + API |
| Rotas protegidas (autenticação) | Manual + Automação E2E |

### 2.2 O que NÃO será testado

- Integração com gateways de pagamento reais
- Notificações por push ou e-mail
- Performance sob carga (stress test)
- Acessibilidade (a11y)
- Testes em navegadores mobile

---

## 3. Tipos de Teste

### 3.1 Teste Funcional
Verifica se cada funcionalidade do sistema opera conforme o especificado nos requisitos. Inclui fluxos positivos (caminho feliz) e negativos (entradas inválidas).

### 3.2 Teste de API (Caixa Preta)
Testa os endpoints REST diretamente via Postman, validando:
- Status HTTP retornado
- Corpo da resposta (JSON)
- Comportamento com dados válidos e inválidos
- Autenticação e autorização

### 3.3 Teste de Regras de Negócio
Valida as restrições e políticas do sistema:
- Carrinho com múltiplos restaurantes
- Pedido mínimo (boundary value: R$ 19,99 / R$ 20,00 / R$ 20,01)
- Restaurante fechado
- Transições de status inválidas
- Avaliação dupla

### 3.4 Teste de Boundary Value (Valor Limite)
Testa os limites de entrada para detectar comportamentos inesperados nas fronteiras:
- Quantidade de itens: 0, 1, 9, 10, 11
- Valor do pedido: R$ 19,99, R$ 20,00
- Rating: 0, 1, 5, 6
- Endereço: 4 caracteres, 5 caracteres

### 3.5 Teste de Segurança (básico)
- Acesso a rotas protegidas sem token
- Acesso de admin a pedidos de outro restaurante
- Tentativa de avaliação de pedido de outro usuário

### 3.6 Teste E2E (End-to-End) com Playwright
Automatiza os fluxos completos do usuário no navegador, simulando interações reais:
- Fluxo completo de compra
- Fluxo de autenticação
- Validação de mensagens de erro

---

## 4. Ferramentas

| Ferramenta | Finalidade |
|------------|-----------|
| **Postman** | Testes de API (coleção com todos os endpoints) |
| **Playwright** | Automação E2E com padrão Page Object |
| **SQLite Browser** | Inspeção direta do banco de dados |
| **Browser DevTools** | Inspecionar requests, responses e console |
| **GitHub** | Versionamento dos testes automatizados |

---

## 5. Ambiente de Teste

| Item | Valor |
|------|-------|
| **URL base** | `http://localhost:3000` |
| **Banco de dados** | SQLite (`lumefood/dev.db`) |
| **Node.js** | v18+ |
| **Navegador (E2E)** | Chromium (Playwright padrão) |
| **Reset do banco** | `npm run db:reset` (dentro de `lumefood/`) |

### Pré-requisitos para execução
```bash
# 1. Instalar dependências do LumeFood
cd lumefood
npm install

# 2. Resetar e popular o banco de dados
npx prisma migrate reset --force
npx tsx prisma/seed.ts

# 3. Iniciar o servidor
npm run dev

# 4. (Para automação) Instalar dependências do Playwright
cd ../lumefood-qa/playwright
npm install
npx playwright install chromium
```

---

## 6. Critérios de Entrada

Os testes só podem ser iniciados quando:

- [ ] O ambiente local está configurado e o servidor está rodando em `localhost:3000`
- [ ] O banco de dados foi resetado e populado com o seed
- [ ] As credenciais de teste estão funcionando (login com `joao@lumefood.com`)
- [ ] Os casos de teste estão revisados e aprovados

---

## 7. Critérios de Saída

Os testes podem ser encerrados quando:

- [ ] Todos os casos de teste foram executados
- [ ] 100% dos casos de teste críticos (prioridade Alta) passaram
- [ ] Nenhum defeito crítico ou bloqueador está em aberto
- [ ] Os relatórios de teste foram gerados e arquivados

---

## 8. Classificação de Prioridade

| Prioridade | Descrição | Exemplos |
|------------|-----------|---------|
| **Alta** | Funcionalidades essenciais — falha bloqueia o uso do sistema | Login, criar pedido, validar regras de negócio |
| **Média** | Funcionalidades importantes, mas com workaround | Filtro de restaurante, aplicar cupom |
| **Baixa** | Melhorias de UX ou funcionalidades secundárias | Mensagens de erro de UX, empty states |

---

## 9. Classificação de Severidade dos Defeitos

| Severidade | Descrição |
|------------|-----------|
| **Crítico** | Sistema inacessível ou dado corrompido |
| **Alto** | Funcionalidade principal quebrada sem workaround |
| **Médio** | Funcionalidade com comportamento incorreto, mas com contorno |
| **Baixo** | Problema de interface ou texto incorreto |

---

## 10. Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|---------|-----------|
| Banco de dados com dados inconsistentes | Alta | Alto | Executar `npm run db:reset` antes de cada sessão de testes |
| Servidor não inicializado | Média | Bloqueador | Verificar se `npm run dev` está rodando antes de testar |
| Sessão expirada durante teste manual | Baixa | Médio | Fazer login novamente |
| Conflito de estado no carrinho entre casos | Alta | Médio | Limpar o carrinho entre casos de teste |

---

## 11. Estratégia de Execução

### Fase 1 — Smoke Test (30 min)
Execução rápida dos casos mais críticos para validar que o ambiente está funcional:
- Login com usuário válido ✓
- Visualizar restaurantes ✓
- Adicionar item ao carrinho ✓
- Criar pedido ✓

### Fase 2 — Teste de Regressão Funcional (2–3h)
Execução completa de todos os casos de teste manuais por módulo.

### Fase 3 — Teste de API com Postman (1–2h)
Execução da coleção Postman validando todos os endpoints com dados válidos e inválidos.

### Fase 4 — Automação E2E com Playwright (automatizado)
Execução dos testes automatizados:
```bash
cd lumefood-qa/playwright
npx playwright test
npx playwright test --reporter=html  # Gera relatório visual
```

---

## 12. Entregáveis

| Entregável | Descrição |
|------------|-----------|
| Plano de Teste | Este documento |
| Casos de Teste | `04-casos-de-teste.md` |
| Coleção Postman | Collection JSON com todos os endpoints |
| Projeto Playwright | Código dos testes automatizados (padrão Page Object) |
| Relatório de Execução | Resultado dos testes com status pass/fail |
