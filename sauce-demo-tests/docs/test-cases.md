# Casos de Teste - Sauce Demo

##  Objetivo
Validar as principais funcionalidades da aplicação Sauce Demo, garantindo que o fluxo de autenticação, navegação, gerenciamento de produtos, carrinho e checkout funcionem conforme esperado.

---

## Tabela Resumida

| ID | Cenário | Caso de Teste | Passos | Resultado Esperado |
|----|--------|---------------|--------|--------------------|
| TC01 | Login | Login válido | Inserir user e senha válidos | Login realizado |
| TC02 | Login | Login inválido | Inserir credenciais inválidas | Mensagem de erro |
| TC03 | Produtos | Ordenar produtos | Selecionar filtro "Price Low to High" | Produtos ordenados |
| TC04 | Carrinho | Adicionar item | Clicar em "Add to cart" | Item no carrinho |
| TC05 | Carrinho | Remover item | Clicar em "Remove" | Item removido |
| TC06 | Checkout | Finalizar compra | Preencher dados + continuar | Compra concluída |
| TC07 | Navegação | Navegar entre páginas | Acessar páginas | Navegação funcional |
| TC08 | Logout | Logout do sistema | Clicar em logout | Sessão encerrada |

## Matriz de Rastreabilidade

| Funcionalidade       | Cenário             | Casos de Teste |
|----------------------|---------------------|----------------|
| Autenticação         | Login               | TC01, TC02     |
| Produtos             | Ordenação           | TC03           |
| Carrinho             | Gerenciamento       | TC04, TC05     |
| Checkout             | Finalização         | TC06           |
| Navegação            | Navegação geral     | TC07           |
| Sessão               | Logout              | TC08           |

# TC01 - Login com usuário válido

## Pré-condição
- Usuário na página de login
- Navegador aberto

## Dados de teste
- Username: standard_user
- Password: secret_sauce

## Passos
1. Inserir username válido
2. Inserir senha válida
3. Clicar no botão "Login"

## Resultado esperado
- Usuário redirecionado para /inventory.html
- Lista de produtos exibida
- Ícone do carrinho visível
- Nenhuma mensagem de erro exibida

## Pós-condição
- Sessão ativa

# TC02 - Login com usuário inválido

## Pré-condição
- Usuário na página de login (https://www.saucedemo.com/)
- Navegador aberto

## Dados de teste
- Username: invalid_user
- Password: invalid_password

## Passos
1. Inserir um username inválido no campo "Username"
2. Inserir uma senha inválida no campo "Password"
3. Clicar no botão "Login"

## Resultado esperado
- Sistema NÃO deve permitir o login
- Deve exibir mensagem de erro:
  "Epic sadface: Username and password do not match any user in this service"
- Usuário permanece na página de login
- Ícone de erro deve ser exibido no campo de input

## Pós-condição
- Nenhuma sessão iniciada

# TC03 - Ordenação de Produtos por Preço (Low to High)

## Pré-condição
- Usuário está logado no sistema
- Usuário está na página de inventário de produtos (`/inventory.html`)
- Lista de produtos carregada corretamente

## Dados de teste
- Filtro selecionado: `Price (low to high)`
- Produtos com diferentes faixas de preço disponíveis na listagem

## Passos
1. Acessar a página de inventário de produtos
2. Localizar o dropdown de ordenação de produtos
3. Clicar no dropdown de ordenação
4. Selecionar a opção **"Price (low to high)"**
5. Validar a ordenação da lista de produtos

## Resultado esperado
- Produtos são exibidos em ordem crescente de preço
- O primeiro produto possui o menor preço da lista
- O último produto possui o maior preço da lista
- A ordenação é aplicada dinamicamente (sem reload da página)
- Nenhuma mensagem de erro é exibida na interface ou console

## Pós-condição
- Ordenação aplicada na sessão atual do usuário
- Estado da listagem atualizado conforme o filtro selecionado

# TC04 - Adicionar Item ao Carrinho

## Pré-condição
- Usuário está logado no sistema
- Usuário está na página de inventário de produtos (`/inventory.html`)
- Produto está visível na lista

## Dados de teste
- Produto selecionado disponível na listagem
- Botão: `Add to cart`

## Passos
1. Acessar a página de inventário de produtos
2. Localizar um produto disponível na listagem
3. Clicar no botão **"Add to cart"**
4. Acessar o carrinho de compras

## Resultado esperado
- Item selecionado é adicionado ao carrinho
- Ícone do carrinho exibe a quantidade atualizada
- Produto aparece corretamente na página do carrinho
- Nenhuma mensagem de erro é exibida

## Pós-condição
- Carrinho atualizado com o item selecionado
- Estado do carrinho persistido na sessão do usuário

# TC05 - Remover Item do Carrinho

## Pré-condição
- Usuário está logado no sistema
- Usuário possui pelo menos um item no carrinho
- Usuário está na página do carrinho de compras (`/inventory.html`)

## Dados de teste
- Item previamente adicionado ao carrinho
- Botão: `Remove`

## Passos
1. Acessar a página de inventário de produtos
2. Localizar o item existente no carrinho
3. Clicar no botão **"Remove"**
4. Verificar atualização da lista de itens no carrinho

## Resultado esperado
- Item selecionado é removido do carrinho
- Carrinho é atualizado imediatamente
- Quantidade no ícone do carrinho é reduzida corretamente
- Caso não haja mais itens, carrinho fica vazio
- Nenhuma mensagem de erro é exibida
- Produto volta a condição de Add to Cart

## Pós-condição
- Carrinho atualizado sem o item removido
- Estado do carrinho refletido corretamente na sessão do usuário
- Produto disponível para seleção novamente

# TC06 - Finalizar compra (Checkout completo)

## Pré-condição
- Usuário logado na aplicação
- Usuário na página de produtos (/inventory.html)
- Pelo menos um item adicionado ao carrinho

## Dados de teste
- Produto: Sauce Labs Backpack
- First Name: João
- Last Name: Silva
- Postal Code: 12345

## Passos
1. Clicar no ícone do carrinho
2. Validar que o item está presente no carrinho
3. Clicar no botão "Checkout"
4. Preencher o campo "First Name"
5. Preencher o campo "Last Name"
6. Preencher o campo "Postal Code"
7. Clicar no botão "Continue"
8. Validar informações do pedido na tela de overview
9. Clicar no botão "Finish"

## Resultado esperado
- Usuário deve ser redirecionado para a página de confirmação (/checkout-complete.html)
- Mensagem "Thank you for your order!" deve ser exibida
- Resumo do pedido deve ser finalizado com sucesso
- Carrinho deve ser esvaziado após a finalização
- Nenhuma mensagem de erro deve ser exibida durante o fluxo

## Pós-condição
- Pedido finalizado com sucesso
- Carrinho vazio
- Sessão do usuário permanece ativa

# TC07 - Navegação entre páginas

## Pré-condição
- Usuário logado na aplicação
- Usuário na página de produtos (/inventory.html)

## Dados de teste
- Usuário: standard_user

## Passos
1. Validar que o usuário está na página de produtos
2. Clicar no ícone do carrinho
3. Validar redirecionamento para a página do carrinho (/cart.html)
4. Clicar no botão "Continue Shopping"
5. Validar retorno para a página de produtos (/inventory.html)
6. Abrir o menu lateral (hamburger menu)
7. Clicar na opção "About" (ou outra disponível)
8. Validar redirecionamento para a página externa ou interna
9. Retornar para a aplicação (quando aplicável)

## Resultado esperado
- Navegação entre páginas deve ocorrer sem erros
- URLs devem corresponder às páginas acessadas
- Elementos esperados devem estar visíveis em cada página
- Nenhuma quebra de layout deve ocorrer durante a navegação
- Nenhuma mensagem de erro deve ser exibida
- Sessão do usuário deve permanecer ativa durante toda a navegação

## Pós-condição
- Usuário permanece logado
- Aplicação permanece estável após navegação

# TC08 - Logout do sistema

## Pré-condição
- Usuário logado na aplicação
- Usuário em qualquer página autenticada (ex: /inventory.html)

## Dados de teste
- Usuário: standard_user

## Passos
1. Validar que o usuário está logado (visualização de produtos ou elementos autenticados)
2. Clicar no menu lateral (hamburger menu)
3. Clicar na opção "Logout"
4. Observar o redirecionamento da aplicação

## Resultado esperado
- Usuário deve ser redirecionado para a página de login (/index.html)
- Sessão do usuário deve ser encerrada
- Não deve ser possível acessar páginas internas via URL (ex: /inventory.html)
- Campos de login devem estar visíveis novamente
- Nenhuma informação do usuário deve permanecer na tela

## Pós-condição
- Sessão encerrada
- Usuário desconectado do sistema