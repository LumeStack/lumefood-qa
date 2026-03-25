# Casos de Teste — LumeFood

> **Projeto:** LumeFood — Clone do iFood para ensino de QA
> **Versão:** 1.0
> **Data:** Março 2026

---

## Legenda

| Campo | Descrição |
|-------|-----------|
| **ID** | Identificador único do caso |
| **Módulo** | Área funcional do sistema |
| **Tipo** | Positivo (fluxo esperado) / Negativo (erro esperado) |
| **Prioridade** | Alta / Média / Baixa |
| **Pré-condição** | Estado necessário antes de executar |
| **Passos** | Ações a executar |
| **Resultado Esperado** | O que deve acontecer |

---

## Módulo 01 — Autenticação

---

### CT-001 — Login com credenciais válidas

| Campo | Valor |
|-------|-------|
| **Módulo** | Autenticação |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | Usuário `joao@lumefood.com` cadastrado no banco |

**Passos:**
1. Acessar `http://localhost:3000/login`
2. Preencher e-mail: `joao@lumefood.com`
3. Preencher senha: `senha123`
4. Clicar em "Entrar"

**Resultado Esperado:**
- Usuário é redirecionado para a home (`/`)
- O nome "João" aparece no header
- Não há mensagem de erro

---

### CT-002 — Login com senha incorreta

| Campo | Valor |
|-------|-------|
| **Módulo** | Autenticação |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | Usuário `joao@lumefood.com` cadastrado |

**Passos:**
1. Acessar `/login`
2. Preencher e-mail: `joao@lumefood.com`
3. Preencher senha: `senhaerrada`
4. Clicar em "Entrar"

**Resultado Esperado:**
- Usuário permanece na página de login
- Mensagem de erro é exibida (ex: "E-mail ou senha incorretos")
- Nenhum redirecionamento ocorre

---

### CT-003 — Login com e-mail não cadastrado

| Campo | Valor |
|-------|-------|
| **Módulo** | Autenticação |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | Nenhuma |

**Passos:**
1. Acessar `/login`
2. Preencher e-mail: `naocadastrado@teste.com`
3. Preencher senha: `qualquersenha`
4. Clicar em "Entrar"

**Resultado Esperado:**
- Usuário permanece na página de login
- Mensagem de erro é exibida
- Nenhum redirecionamento ocorre

---

### CT-004 — Login com campos em branco

| Campo | Valor |
|-------|-------|
| **Módulo** | Autenticação |
| **Tipo** | Negativo |
| **Prioridade** | Média |
| **Pré-condição** | Nenhuma |

**Passos:**
1. Acessar `/login`
2. Deixar os campos de e-mail e senha em branco
3. Clicar em "Entrar"

**Resultado Esperado:**
- Formulário exibe validação de campos obrigatórios
- Requisição não é enviada ao servidor

---

### CT-005 — Cadastro de novo usuário com dados válidos

| Campo | Valor |
|-------|-------|
| **Módulo** | Autenticação |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | E-mail `novousuario@teste.com` não cadastrado |

**Passos:**
1. Acessar `/register`
2. Preencher nome: `Novo Usuário`
3. Preencher e-mail: `novousuario@teste.com`
4. Preencher senha: `senha123`
5. Clicar em "Cadastrar"

**Resultado Esperado:**
- Usuário é criado no banco de dados
- Usuário é autenticado e redirecionado para a home
- Nome aparece no header

---

### CT-006 — Cadastro com e-mail já existente

| Campo | Valor |
|-------|-------|
| **Módulo** | Autenticação |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | `joao@lumefood.com` já cadastrado |

**Passos:**
1. Acessar `/register`
2. Preencher nome, e-mail `joao@lumefood.com` e senha
3. Clicar em "Cadastrar"

**Resultado Esperado:**
- HTTP 409 (Conflict) retornado pela API
- Mensagem de erro: "E-mail já cadastrado"
- Usuário permanece na página de cadastro

---

### CT-007 — Acesso a rota protegida sem autenticação

| Campo | Valor |
|-------|-------|
| **Módulo** | Autenticação |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | Usuário NÃO autenticado |

**Passos:**
1. Sem fazer login, acessar diretamente `http://localhost:3000/pedidos`

**Resultado Esperado:**
- Usuário é redirecionado para `/login`
- Página de pedidos não é exibida

---

## Módulo 02 — Restaurantes

---

### CT-008 — Listar restaurantes na home

| Campo | Valor |
|-------|-------|
| **Módulo** | Restaurantes |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | Banco populado com seed |

**Passos:**
1. Acessar `http://localhost:3000`

**Resultado Esperado:**
- Pelo menos 6 restaurantes são exibidos
- Cada card exibe: nome, categoria, avaliação, tempo de entrega, taxa de entrega
- "Pizza Express" aparece com indicador de fechado

---

### CT-009 — Filtrar restaurantes por categoria

| Campo | Valor |
|-------|-------|
| **Módulo** | Restaurantes |
| **Tipo** | Positivo |
| **Prioridade** | Média |
| **Pré-condição** | Banco populado com seed |

**Passos:**
1. Acessar a home
2. Clicar no filtro "Pizza"

**Resultado Esperado:**
- Apenas restaurantes da categoria "Pizza" são exibidos
- "Bella Napoli Pizza" e "Pizza Express" aparecem
- Restaurantes de outras categorias são ocultados

---

### CT-010 — Buscar restaurante por nome

| Campo | Valor |
|-------|-------|
| **Módulo** | Restaurantes |
| **Tipo** | Positivo |
| **Prioridade** | Média |
| **Pré-condição** | Banco populado com seed |

**Passos:**
1. Acessar a home
2. Digitar "Sushi" no campo de busca

**Resultado Esperado:**
- Apenas "Sushi Zen" é exibido
- Outros restaurantes são filtrados

---

### CT-011 — Visualizar cardápio de restaurante aberto

| Campo | Valor |
|-------|-------|
| **Módulo** | Restaurantes |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | Banco populado |

**Passos:**
1. Acessar a home
2. Clicar em "Bella Napoli Pizza"

**Resultado Esperado:**
- Página do restaurante é exibida com banner e informações
- Itens do cardápio são listados por categoria
- Cada item exibe nome, descrição, preço e botão "Adicionar"

---

### CT-012 — Verificar indicador de restaurante fechado

| Campo | Valor |
|-------|-------|
| **Módulo** | Restaurantes |
| **Tipo** | Positivo |
| **Prioridade** | Média |
| **Pré-condição** | "Pizza Express" com `isOpen = false` no banco |

**Passos:**
1. Acessar a home
2. Localizar o card "Pizza Express"

**Resultado Esperado:**
- Card do "Pizza Express" exibe indicador visual de "Fechado"
- Cor ou badge diferencia dos restaurantes abertos

---

## Módulo 03 — Carrinho

---

### CT-013 — Adicionar item ao carrinho

| Campo | Valor |
|-------|-------|
| **Módulo** | Carrinho |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | Usuário autenticado, carrinho vazio |

**Passos:**
1. Acessar o cardápio de "Bella Napoli Pizza"
2. Clicar em "Adicionar" no item "Margherita"

**Resultado Esperado:**
- Item adicionado ao carrinho (contador no header atualizado)
- Toast de confirmação exibido

---

### CT-014 — Adicionar itens de dois restaurantes diferentes

| Campo | Valor |
|-------|-------|
| **Módulo** | Carrinho |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | Usuário autenticado, carrinho com item de "Bella Napoli" |

**Passos:**
1. Adicionar um item de "Bella Napoli Pizza" ao carrinho
2. Navegar até "BurgerHouse"
3. Tentar adicionar "Classic Burger" ao carrinho

**Resultado Esperado:**
- API retorna HTTP 409
- Toast de erro: "Carrinho tem itens de outro restaurante"
- Item NÃO é adicionado ao carrinho

---

### CT-015 — Alterar quantidade de item no carrinho

| Campo | Valor |
|-------|-------|
| **Módulo** | Carrinho |
| **Tipo** | Positivo |
| **Prioridade** | Média |
| **Pré-condição** | Usuário autenticado, carrinho com 1 item |

**Passos:**
1. Acessar `/carrinho`
2. Clicar no botão "+" do item

**Resultado Esperado:**
- Quantidade do item aumenta para 2
- Subtotal e total são recalculados corretamente

---

### CT-016 — Limite máximo de 10 unidades por item

| Campo | Valor |
|-------|-------|
| **Módulo** | Carrinho |
| **Tipo** | Negativo (Boundary) |
| **Prioridade** | Média |
| **Pré-condição** | Item com quantidade 10 no carrinho |

**Passos:**
1. Acessar `/carrinho`
2. Clicar no botão "+" de um item já com quantidade 10

**Resultado Esperado:**
- API retorna HTTP 400
- Quantidade não ultrapassa 10

---

### CT-017 — Aplicar cupom válido

| Campo | Valor |
|-------|-------|
| **Módulo** | Carrinho |
| **Tipo** | Positivo |
| **Prioridade** | Média |
| **Pré-condição** | Carrinho com itens, cupom `LUMEFOOD10` ativo |

**Passos:**
1. Acessar `/carrinho`
2. Digitar `LUMEFOOD10` no campo de cupom
3. Clicar em "Aplicar"

**Resultado Esperado:**
- Desconto de 10% é aplicado e exibido
- Total é recalculado corretamente
- Mensagem de sucesso exibida

---

### CT-018 — Aplicar cupom inválido

| Campo | Valor |
|-------|-------|
| **Módulo** | Carrinho |
| **Tipo** | Negativo |
| **Prioridade** | Média |
| **Pré-condição** | Carrinho com itens |

**Passos:**
1. Acessar `/carrinho`
2. Digitar `CUPOMINVALIDO` no campo de cupom
3. Clicar em "Aplicar"

**Resultado Esperado:**
- Mensagem de erro: "Cupom inválido"
- Nenhum desconto é aplicado
- Total permanece inalterado

---

## Módulo 04 — Checkout e Pedido

---

### CT-019 — Realizar pedido com dados válidos

| Campo | Valor |
|-------|-------|
| **Módulo** | Checkout |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | Usuário autenticado, carrinho com itens ≥ R$ 20,00 de restaurante aberto |

**Passos:**
1. Acessar `/checkout`
2. Preencher endereço: `Rua das Flores, 123, São Paulo`
3. Selecionar forma de pagamento: PIX
4. Clicar em "Confirmar pedido"

**Resultado Esperado:**
- API retorna HTTP 201
- Carrinho é limpo
- Usuário é redirecionado para `/pedidos/[id]`
- Detalhes do pedido são exibidos
- Status inicial: "Aguardando confirmação"

---

### CT-020 — Tentar pedido sem endereço

| Campo | Valor |
|-------|-------|
| **Módulo** | Checkout |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | Usuário autenticado, carrinho com itens |

**Passos:**
1. Acessar `/checkout`
2. Deixar o campo de endereço em branco
3. Clicar em "Confirmar pedido"

**Resultado Esperado:**
- Toast de erro: "Informe o endereço de entrega"
- Pedido NÃO é criado
- Usuário permanece na página de checkout

---

### CT-021 — Tentar pedido abaixo do valor mínimo

| Campo | Valor |
|-------|-------|
| **Módulo** | Checkout |
| **Tipo** | Negativo (Boundary) |
| **Prioridade** | Alta |
| **Pré-condição** | Carrinho com total < R$ 20,00 |

**Passos:**
1. Montar carrinho com itens totalizando R$ 15,00
2. Acessar `/checkout`
3. Preencher endereço e forma de pagamento
4. Clicar em "Confirmar pedido"

**Resultado Esperado:**
- API retorna HTTP 400
- Mensagem de erro exibida com o valor mínimo
- Pedido NÃO é criado

---

### CT-022 — Tentar pedido em restaurante fechado

| Campo | Valor |
|-------|-------|
| **Módulo** | Checkout |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | Carrinho com itens do "Pizza Express" (restaurante fechado) |

**Passos:**
1. Montar carrinho com itens do "Pizza Express"
2. Ir para `/checkout` e tentar confirmar

**Resultado Esperado:**
- API retorna HTTP 400
- Mensagem: "Este restaurante está fechado no momento"
- Pedido NÃO é criado

---

## Módulo 05 — Pedidos

---

### CT-023 — Listar pedidos do usuário

| Campo | Valor |
|-------|-------|
| **Módulo** | Pedidos |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | Usuário autenticado com pedidos no banco |

**Passos:**
1. Fazer login como `joao@lumefood.com`
2. Acessar `/pedidos`

**Resultado Esperado:**
- Lista de pedidos exibida, do mais recente ao mais antigo
- Cada item exibe: restaurante, data, status, itens resumidos, total
- Botão "Ver detalhes →" funcional em cada pedido

---

### CT-024 — Visualizar detalhes de um pedido

| Campo | Valor |
|-------|-------|
| **Módulo** | Pedidos |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | Usuário com pedido existente |

**Passos:**
1. Acessar `/pedidos`
2. Clicar em "Ver detalhes →" em um pedido

**Resultado Esperado:**
- Página de detalhes exibe: restaurante, nº do pedido, data, status, endereço, forma de pagamento
- Itens listados com quantidade e preço unitário
- Subtotal, taxa de entrega, desconto e total corretos
- Tracker de status com a etapa atual destacada

---

### CT-025 — Usuário sem pedidos vê empty state

| Campo | Valor |
|-------|-------|
| **Módulo** | Pedidos |
| **Tipo** | Positivo |
| **Prioridade** | Baixa |
| **Pré-condição** | Usuário `pedro@lumefood.com` sem pedidos no banco |

**Passos:**
1. Fazer login como `pedro@lumefood.com`
2. Acessar `/pedidos`

**Resultado Esperado:**
- Mensagem de "Você ainda não fez nenhum pedido" exibida
- Botão "Ver restaurantes" presente e funcional

---

## Módulo 06 — Avaliação

---

### CT-026 — Avaliar pedido com status DELIVERED

| Campo | Valor |
|-------|-------|
| **Módulo** | Avaliação |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | Pedido com status `DELIVERED`, sem avaliação prévia |

**Passos:**
1. Acessar `/pedidos/[id]` de um pedido entregue
2. Selecionar nota 5
3. Preencher comentário: "Muito bom!"
4. Clicar em "Enviar avaliação"

**Resultado Esperado:**
- API retorna HTTP 201
- Avaliação registrada no banco
- Formulário de avaliação é substituído pela avaliação enviada

---

### CT-027 — Tentar avaliar pedido não entregue

| Campo | Valor |
|-------|-------|
| **Módulo** | Avaliação |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | Pedido com status `PENDING` ou `PREPARING` |

**Passos:**
1. Enviar `POST /api/avaliacoes` com o ID de um pedido não entregue

**Resultado Esperado:**
- API retorna HTTP 400
- Mensagem: "Só é possível avaliar pedidos entregues"

---

### CT-028 — Tentar avaliar o mesmo pedido duas vezes

| Campo | Valor |
|-------|-------|
| **Módulo** | Avaliação |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | Pedido `DELIVERED` já avaliado |

**Passos:**
1. Enviar `POST /api/avaliacoes` com o ID de um pedido já avaliado

**Resultado Esperado:**
- API retorna HTTP 409
- Mensagem de erro indicando avaliação duplicada

---

### CT-029 — Avaliar com nota fora do limite (0 e 6)

| Campo | Valor |
|-------|-------|
| **Módulo** | Avaliação |
| **Tipo** | Negativo (Boundary) |
| **Prioridade** | Alta |
| **Pré-condição** | Pedido `DELIVERED` sem avaliação |

**Passos:**
1. Enviar `POST /api/avaliacoes` com `rating: 0`
2. Repetir com `rating: 6`

**Resultado Esperado:**
- API retorna HTTP 400 para ambos os casos
- Mensagem de erro sobre o intervalo válido (1–5)

---

## Módulo 07 — Painel Admin

---

### CT-030 — Admin visualiza pedidos do seu restaurante

| Campo | Valor |
|-------|-------|
| **Módulo** | Admin |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | Login como `admin.pizzaria@lumefood.com` |

**Passos:**
1. Fazer login como admin da Bella Napoli
2. Acessar `/admin/pedidos`

**Resultado Esperado:**
- Apenas pedidos da "Bella Napoli Pizza" são exibidos
- Pedidos de outros restaurantes NÃO aparecem

---

### CT-031 — Admin avança status de PENDING para ACCEPTED

| Campo | Valor |
|-------|-------|
| **Módulo** | Admin |
| **Tipo** | Positivo |
| **Prioridade** | Alta |
| **Pré-condição** | Existe pedido `PENDING` da Bella Napoli |

**Passos:**
1. Login como `admin.pizzaria@lumefood.com`
2. Acessar `/admin/pedidos`
3. Clicar em "Confirmar pedido" no pedido `PENDING`

**Resultado Esperado:**
- API `PATCH /api/pedidos/[id]/status` retorna HTTP 200
- Status do pedido atualizado para `ACCEPTED`
- Interface reflete o novo status

---

### CT-032 — Admin tenta transição de status inválida

| Campo | Valor |
|-------|-------|
| **Módulo** | Admin |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | Pedido com status `DELIVERED` |

**Passos:**
1. Enviar `PATCH /api/pedidos/[id]/status` com `status: PREPARING` para pedido `DELIVERED`

**Resultado Esperado:**
- API retorna HTTP 400
- Status do pedido NÃO é alterado
- Mensagem de erro sobre transição inválida

---

### CT-033 — Admin tenta acessar pedidos de outro restaurante

| Campo | Valor |
|-------|-------|
| **Módulo** | Admin |
| **Tipo** | Negativo |
| **Prioridade** | Alta |
| **Pré-condição** | Pedido pertence ao BurgerHouse, admin logado é da Bella Napoli |

**Passos:**
1. Login como `admin.pizzaria@lumefood.com`
2. Enviar `PATCH /api/pedidos/[id-do-burguer]/status` com novo status

**Resultado Esperado:**
- API retorna HTTP 403 (Forbidden)
- Status NÃO é alterado

---

## Matriz de Rastreabilidade

| Caso de Teste | Requisito | Prioridade | Tipo |
|---------------|-----------|------------|------|
| CT-001 | RF002 | Alta | Positivo |
| CT-002 | RF002 | Alta | Negativo |
| CT-003 | RF002 | Alta | Negativo |
| CT-004 | RF002 | Média | Negativo |
| CT-005 | RF001 | Alta | Positivo |
| CT-006 | RF003 | Alta | Negativo |
| CT-007 | RF004 | Alta | Negativo |
| CT-008 | RF006 | Alta | Positivo |
| CT-009 | RF007 | Média | Positivo |
| CT-010 | RF008 | Média | Positivo |
| CT-011 | RF011 | Alta | Positivo |
| CT-012 | RF010 | Média | Positivo |
| CT-013 | RF014 | Alta | Positivo |
| CT-014 | RN001 | Alta | Negativo |
| CT-015 | RF015 | Média | Positivo |
| CT-016 | RN002 | Média | Negativo |
| CT-017 | RF018, RN — | Média | Positivo |
| CT-018 | RF018 | Média | Negativo |
| CT-019 | RF020, RF021 | Alta | Positivo |
| CT-020 | RF020 | Alta | Negativo |
| CT-021 | RN003 | Alta | Negativo |
| CT-022 | RN004 | Alta | Negativo |
| CT-023 | RF024 | Alta | Positivo |
| CT-024 | RF025 | Alta | Positivo |
| CT-025 | RF024 | Baixa | Positivo |
| CT-026 | RF028, RF029 | Alta | Positivo |
| CT-027 | RN005 | Alta | Negativo |
| CT-028 | RN006 | Alta | Negativo |
| CT-029 | RN007 | Alta | Negativo |
| CT-030 | RF030, RN010 | Alta | Positivo |
| CT-031 | RF027, RN008 | Alta | Positivo |
| CT-032 | RN008, RN009 | Alta | Negativo |
| CT-033 | RN010 | Alta | Negativo |
