# Funcionalidades do Sistema — LumeFood

> **Projeto:** LumeFood — Clone do iFood para ensino de QA
> **Versão:** 1.0
> **Data:** Março 2026

---

## 1. Mapa de Funcionalidades

```
LumeFood
├── Autenticação
│   ├── Cadastro de usuário
│   ├── Login
│   └── Logout
├── Home
│   ├── Listagem de restaurantes
│   ├── Filtro por categoria
│   └── Busca por nome
├── Restaurante
│   ├── Detalhes do restaurante
│   └── Cardápio (agrupado por categorias)
├── Carrinho
│   ├── Adicionar item
│   ├── Alterar quantidade
│   ├── Remover item
│   ├── Limpar carrinho
│   └── Aplicar cupom
├── Checkout
│   ├── Informar endereço
│   ├── Escolher forma de pagamento
│   └── Confirmar pedido
├── Pedidos
│   ├── Histórico de pedidos
│   ├── Detalhes do pedido
│   └── Tracker de status
├── Avaliação
│   └── Avaliar pedido entregue
└── Painel Admin
    ├── Gerenciar cardápio
    └── Gerenciar pedidos
```

---

## 2. Detalhamento por Módulo

---

### 2.1 Módulo: Autenticação

#### F01 — Cadastro de Usuário
**Descrição:** Permite que um novo usuário crie uma conta na plataforma.

**Campos obrigatórios:** Nome, E-mail, Senha

**Fluxo principal:**
1. Usuário acessa `/register`
2. Preenche nome, e-mail e senha
3. Clica em "Cadastrar"
4. Sistema valida os dados e cria o usuário
5. Usuário é redirecionado para a home autenticado

**Fluxos alternativos:**
- E-mail já cadastrado → exibe mensagem de erro
- Campos em branco → validação no formulário

---

#### F02 — Login
**Descrição:** Permite que um usuário existente acesse sua conta.

**Campos obrigatórios:** E-mail, Senha

**Fluxo principal:**
1. Usuário acessa `/login`
2. Preenche e-mail e senha
3. Clica em "Entrar"
4. Sistema autentica via NextAuth
5. Usuário é redirecionado para a home

**Fluxos alternativos:**
- Credenciais inválidas → "E-mail ou senha incorretos"
- Campos em branco → validação no formulário

---

#### F03 — Logout
**Descrição:** Encerra a sessão do usuário.

**Fluxo principal:**
1. Usuário clica em "Sair" no header
2. Sessão é invalidada
3. Usuário é redirecionado para a home

---

### 2.2 Módulo: Home

#### F04 — Listagem de Restaurantes
**Descrição:** Exibe todos os restaurantes cadastrados com suas informações principais.

**Informações exibidas:** Nome, categoria, imagem, avaliação, tempo de entrega, taxa de entrega, pedido mínimo, indicador de aberto/fechado.

**Endpoint:** `GET /api/restaurantes`

---

#### F05 — Filtro por Categoria
**Descrição:** Filtra os restaurantes exibidos por categoria culinária.

**Categorias disponíveis:** Pizza, Burguer, Sushi, Frango, Saudável

**Endpoint:** `GET /api/restaurantes?categoria=Pizza`

---

#### F06 — Busca por Nome
**Descrição:** Filtra restaurantes em tempo real conforme o usuário digita.

**Endpoint:** `GET /api/restaurantes?search=bella`

---

### 2.3 Módulo: Restaurante

#### F07 — Detalhes do Restaurante
**Descrição:** Exibe o banner com informações detalhadas do restaurante.

**Rota:** `/restaurante/[id]`

**Informações:** Nome, descrição, categoria, avaliação média, tempo de entrega, taxa de entrega, pedido mínimo, status (aberto/fechado).

---

#### F08 — Cardápio
**Descrição:** Exibe os itens do menu agrupados por categoria, com nome, descrição, imagem e preço.

**Endpoint:** `GET /api/restaurantes/[id]/cardapio`

---

### 2.4 Módulo: Carrinho

#### F09 — Adicionar Item ao Carrinho
**Descrição:** Adiciona um item do cardápio ao carrinho do usuário.

**Regra:** Só permite itens do mesmo restaurante. Se o usuário tentar adicionar de outro, retorna erro 409.

**Endpoint:** `POST /api/carrinho/items`

---

#### F10 — Alterar Quantidade
**Descrição:** Incrementa ou decrementa a quantidade de um item no carrinho.

**Regra:** Mínimo 1, máximo 10 unidades.

**Endpoint:** `PATCH /api/carrinho/items/[itemId]`

---

#### F11 — Remover Item
**Descrição:** Remove um item específico do carrinho.

**Endpoint:** `DELETE /api/carrinho/items/[itemId]`

---

#### F12 — Limpar Carrinho
**Descrição:** Remove todos os itens do carrinho.

**Endpoint:** `DELETE /api/carrinho`

---

#### F13 — Aplicar Cupom
**Descrição:** Aplica um código de desconto ao carrinho.

**Regra:** O cupom deve estar ativo. Cupons inválidos ou inativos retornam erro.

**Endpoint:** `POST /api/cupons/validar`

**Cupom de teste:** `LUMEFOOD10` → 10%

---

### 2.5 Módulo: Checkout

#### F14 — Finalizar Pedido
**Descrição:** O usuário informa endereço e forma de pagamento e confirma o pedido.

**Rota:** `/checkout`

**Formas de pagamento:** Cartão de crédito, Cartão de débito, PIX, Dinheiro

**Fluxo:**
1. Sistema carrega itens do carrinho
2. Usuário preenche endereço de entrega
3. Usuário seleciona forma de pagamento
4. Clica em "Confirmar pedido"
5. API cria o pedido, limpa o carrinho
6. Usuário é redirecionado para `/pedidos/[id]`

**Validações:**
- Endereço obrigatório (mínimo 5 caracteres)
- Valor mínimo de R$ 20,00
- Restaurante deve estar aberto

**Endpoint:** `POST /api/pedidos`

---

### 2.6 Módulo: Pedidos

#### F15 — Histórico de Pedidos
**Descrição:** Lista todos os pedidos do usuário autenticado, do mais recente ao mais antigo.

**Rota:** `/pedidos`

**Endpoint:** `GET /api/pedidos`

**Informações exibidas:** Restaurante, data, código do pedido, status, itens (resumo), total.

---

#### F16 — Detalhes do Pedido
**Descrição:** Exibe todas as informações de um pedido específico.

**Rota:** `/pedidos/[id]`

**Endpoint:** `GET /api/pedidos/[id]`

**Informações exibidas:** Restaurante, endereço, forma de pagamento, itens com quantidade e preço, subtotal, taxa de entrega, desconto, total, tracker de status.

---

#### F17 — Tracker de Status
**Descrição:** Componente visual que mostra a etapa atual do pedido no fluxo de entrega.

**Etapas exibidas:**
1. Aguardando confirmação (PENDING)
2. Pedido confirmado (ACCEPTED)
3. Em preparo (PREPARING)
4. Saiu para entrega (OUT_FOR_DELIVERY)
5. Entregue (DELIVERED)

---

### 2.7 Módulo: Avaliação

#### F18 — Avaliar Pedido
**Descrição:** Permite que o usuário avalie um pedido com status DELIVERED.

**Endpoint:** `POST /api/avaliacoes`

**Campos:** Nota (1–5 estrelas), Comentário (opcional)

**Regras:**
- Apenas pedidos com status DELIVERED
- Apenas uma avaliação por pedido
- Nota obrigatória entre 1 e 5

---

### 2.8 Módulo: Painel Admin

#### F19 — Gerenciar Cardápio
**Descrição:** O administrador pode adicionar, editar e remover itens do cardápio.

**Rota:** `/admin/cardapio`

**Endpoints:**
- `GET /api/admin/cardapio`
- `POST /api/admin/cardapio`
- `PATCH /api/admin/cardapio/[id]`
- `DELETE /api/admin/cardapio/[id]`

---

#### F20 — Gerenciar Pedidos (Admin)
**Descrição:** O administrador visualiza a fila de pedidos e atualiza o status.

**Rota:** `/admin/pedidos`

**Endpoints:**
- `GET /api/admin/pedidos`
- `PATCH /api/pedidos/[id]/status`

**Regra:** Só exibe pedidos do restaurante do admin autenticado.

---

## 3. API — Resumo dos Endpoints

| Método | Endpoint | Autenticação | Descrição |
|--------|----------|-------------|-----------|
| POST | `/api/register` | Público | Cadastra novo usuário |
| POST | `/api/auth/[...nextauth]` | Público | Login / Logout |
| GET | `/api/restaurantes` | Público | Lista restaurantes |
| GET | `/api/restaurantes/[id]` | Público | Detalhes do restaurante |
| GET | `/api/restaurantes/[id]/cardapio` | Público | Cardápio do restaurante |
| GET | `/api/carrinho` | Cliente | Exibe carrinho |
| POST | `/api/carrinho/items` | Cliente | Adiciona item |
| PATCH | `/api/carrinho/items/[id]` | Cliente | Altera quantidade |
| DELETE | `/api/carrinho/items/[id]` | Cliente | Remove item |
| DELETE | `/api/carrinho` | Cliente | Limpa carrinho |
| POST | `/api/cupons/validar` | Cliente | Valida cupom |
| GET | `/api/pedidos` | Cliente | Lista pedidos |
| POST | `/api/pedidos` | Cliente | Cria pedido |
| GET | `/api/pedidos/[id]` | Cliente | Detalhes do pedido |
| PATCH | `/api/pedidos/[id]/status` | Admin | Atualiza status |
| POST | `/api/avaliacoes` | Cliente | Cria avaliação |
| GET | `/api/admin/cardapio` | Admin | Lista cardápio (admin) |
| POST | `/api/admin/cardapio` | Admin | Cria item |
| PATCH | `/api/admin/cardapio/[id]` | Admin | Edita item |
| DELETE | `/api/admin/cardapio/[id]` | Admin | Remove item |
| GET | `/api/admin/pedidos` | Admin | Lista pedidos (admin) |

---

## 4. Fluxo Completo do Cliente

```
[Home] → Escolhe restaurante
  ↓
[Cardápio] → Adiciona itens ao carrinho
  ↓
[Carrinho] → Revisa itens / aplica cupom
  ↓
[Checkout] → Informa endereço e pagamento
  ↓
[Pedido criado] → Redirecionado para /pedidos/[id]
  ↓
[Tracker] → Acompanha o status do pedido
  ↓
[Entregue] → Pode avaliar o pedido
```
