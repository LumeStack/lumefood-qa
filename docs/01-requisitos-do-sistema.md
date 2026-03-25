# Requisitos do Sistema — LumeFood

> **Projeto:** LumeFood — Clone do iFood para ensino de QA
> **Versão:** 1.0
> **Data:** Março 2026
> **Elaborado por:** LumeStack

---

## 1. Visão Geral

O LumeFood é uma plataforma de delivery de comida que permite ao usuário explorar restaurantes, montar seu carrinho, finalizar pedidos e acompanhar o status da entrega em tempo real. O sistema também oferece um painel administrativo para que os donos de restaurante gerenciem o cardápio e a fila de pedidos.

---

## 2. Requisitos Funcionais

Os requisitos funcionais descrevem **o que o sistema deve fazer**.

### 2.1 Autenticação

| ID    | Requisito |
|-------|-----------|
| RF001 | O sistema deve permitir o cadastro de novos usuários com nome, e-mail e senha. |
| RF002 | O sistema deve autenticar usuários via e-mail e senha. |
| RF003 | O sistema deve impedir o cadastro com um e-mail já existente. |
| RF004 | O sistema deve redirecionar para a página de login ao acessar rotas protegidas sem autenticação. |
| RF005 | O sistema deve permitir o logout do usuário. |

### 2.2 Restaurantes

| ID    | Requisito |
|-------|-----------|
| RF006 | O sistema deve exibir a lista de restaurantes disponíveis na página inicial. |
| RF007 | O sistema deve permitir filtrar restaurantes por categoria (Pizza, Burguer, Sushi etc.). |
| RF008 | O sistema deve permitir buscar restaurantes por nome. |
| RF009 | O sistema deve exibir as informações de cada restaurante: nome, categoria, avaliação, tempo de entrega, taxa de entrega e pedido mínimo. |
| RF010 | O sistema deve indicar visualmente quais restaurantes estão fechados. |

### 2.3 Cardápio

| ID    | Requisito |
|-------|-----------|
| RF011 | O sistema deve exibir o cardápio do restaurante agrupado por categorias. |
| RF012 | O sistema deve exibir nome, descrição, imagem e preço de cada item do cardápio. |
| RF013 | O sistema deve ocultar itens marcados como indisponíveis. |

### 2.4 Carrinho

| ID    | Requisito |
|-------|-----------|
| RF014 | O sistema deve permitir adicionar itens ao carrinho. |
| RF015 | O sistema deve permitir alterar a quantidade de um item no carrinho. |
| RF016 | O sistema deve permitir remover um item do carrinho. |
| RF017 | O sistema deve permitir esvaziar o carrinho. |
| RF018 | O sistema deve permitir aplicar um cupom de desconto válido. |
| RF019 | O sistema deve calcular e exibir o subtotal, a taxa de entrega, o desconto e o total do carrinho. |

### 2.5 Pedidos

| ID    | Requisito |
|-------|-----------|
| RF020 | O sistema deve permitir finalizar o pedido informando endereço de entrega e forma de pagamento. |
| RF021 | O sistema deve registrar o pedido no banco de dados ao confirmar o checkout. |
| RF022 | O sistema deve limpar o carrinho após o pedido ser criado. |
| RF023 | O sistema deve redirecionar o usuário para a página de detalhes do pedido após a criação. |
| RF024 | O sistema deve listar todos os pedidos do usuário autenticado, do mais recente ao mais antigo. |
| RF025 | O sistema deve exibir os detalhes de um pedido: itens, valores, endereço, forma de pagamento e histórico de status. |

### 2.6 Rastreamento de Status

| ID    | Requisito |
|-------|-----------|
| RF026 | O sistema deve exibir o status atual do pedido de forma visual (tracker de etapas). |
| RF027 | O administrador do restaurante deve poder atualizar o status do pedido. |

### 2.7 Avaliação

| ID    | Requisito |
|-------|-----------|
| RF028 | O sistema deve permitir que o usuário avalie um pedido com status **DELIVERED**. |
| RF029 | A avaliação deve conter uma nota de 1 a 5 estrelas e um comentário opcional. |

### 2.8 Painel Administrativo

| ID    | Requisito |
|-------|-----------|
| RF030 | O administrador deve conseguir visualizar os pedidos do seu restaurante. |
| RF031 | O administrador deve conseguir avançar o status dos pedidos. |
| RF032 | O administrador deve conseguir adicionar, editar e remover itens do cardápio. |

---

## 3. Requisitos Não Funcionais

Os requisitos não funcionais descrevem **como o sistema deve se comportar**.

| ID     | Categoria       | Requisito |
|--------|-----------------|-----------|
| RNF001 | Desempenho      | As páginas devem carregar em até 3 segundos em conexão de banda larga. |
| RNF002 | Segurança       | As senhas dos usuários devem ser armazenadas com hash bcrypt. |
| RNF003 | Segurança       | Rotas protegidas devem ser inacessíveis sem autenticação válida. |
| RNF004 | Segurança       | A API deve validar e sanitizar todos os dados de entrada. |
| RNF005 | Usabilidade     | O sistema deve exibir mensagens de erro claras para o usuário em caso de falha. |
| RNF006 | Confiabilidade  | A API deve retornar os status HTTP corretos (200, 201, 400, 401, 403, 404, 409, 500). |
| RNF007 | Manutenibilidade | O código deve seguir os padrões do Next.js 15 com App Router. |
| RNF008 | Portabilidade   | O sistema deve rodar localmente sem necessidade de Docker. |

---

## 4. Regras de Negócio

As regras de negócio são **restrições e políticas** que o sistema deve aplicar automaticamente.

| ID   | Regra | Endpoint / Local | Erro esperado |
|------|-------|------------------|---------------|
| RN001 | O carrinho só pode conter itens de **um único restaurante** por vez. | `POST /api/carrinho/items` | HTTP 409 — "Carrinho tem itens de outro restaurante" |
| RN002 | A quantidade máxima de um mesmo item no carrinho é **10 unidades**. | `POST/PATCH /api/carrinho/items` | HTTP 400 |
| RN003 | O valor mínimo para criação de pedido é **R$ 20,00**. | `POST /api/pedidos` | HTTP 400 |
| RN004 | Não é possível criar pedido em um restaurante **fechado**. | `POST /api/pedidos` | HTTP 400 — "Restaurante está fechado" |
| RN005 | Somente pedidos com status **DELIVERED** podem ser avaliados. | `POST /api/avaliacoes` | HTTP 400 |
| RN006 | Não é possível avaliar o mesmo pedido **duas vezes**. | `POST /api/avaliacoes` | HTTP 409 |
| RN007 | A nota da avaliação deve ser um inteiro entre **1 e 5**. | `POST /api/avaliacoes` | HTTP 400 |
| RN008 | As transições de status devem seguir o **fluxo válido** abaixo. | `PATCH /api/pedidos/[id]/status` | HTTP 400 |
| RN009 | **DELIVERED** e **CANCELLED** são estados finais — não podem ser alterados. | `PATCH /api/pedidos/[id]/status` | HTTP 400 |
| RN010 | Um administrador só pode acessar pedidos do **seu próprio restaurante**. | `PATCH /api/pedidos/[id]/status` | HTTP 403 |

### Fluxo de Status Válido

```
PENDING → ACCEPTED → PREPARING → OUT_FOR_DELIVERY → DELIVERED
PENDING → CANCELLED
ACCEPTED → CANCELLED
```

---

## 5. Atores do Sistema

| Ator | Descrição |
|------|-----------|
| **Cliente** | Usuário comum que realiza pedidos. |
| **Administrador** | Dono do restaurante, gerencia cardápio e pedidos. |
| **Sistema** | Processos automáticos (cálculo de totais, validação de cupons etc.). |

---

## 6. Credenciais para Testes

| Papel | E-mail | Senha |
|-------|--------|-------|
| Cliente | joao@lumefood.com | senha123 |
| Cliente | maria@lumefood.com | senha123 |
| Cliente | pedro@lumefood.com | senha123 |
| Admin (Bella Napoli) | admin.pizzaria@lumefood.com | admin123 |
| Admin (BurgerHouse) | admin.burguer@lumefood.com | admin123 |

**Cupom de desconto:** `LUMEFOOD10` → 10% de desconto
