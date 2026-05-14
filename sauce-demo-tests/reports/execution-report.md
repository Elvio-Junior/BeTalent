# Test Execution Report

## Resumo da Execução

| Métrica | Valor |
|--------|------|
| Total de testes | 8 |
| Executados | 8 |
| Passaram | 5 |
| Falharam | 3 |
| Taxa de sucesso | 62.5% |

---

## Testes Executados

| ID | Cenário | Status |
|----|--------|--------|
| TC01 | Login válido | Passou |
| TC02 | Login inválido | Falhou |
| TC03 | Ordenação de produtos | Falhou |
| TC04 | Adicionar item ao carrinho | Passou |
| TC05 | Remover item do carrinho | Passou |
| TC06 | Finalizar compra | Falhou |
| TC07 | Navegação entre páginas | Passou |
| TC08 | Logout | Passou |

---

## Testes Falhados

| ID | Descrição | Bug Relacionado |
|----|----------|----------------|
| TC02 | Login inválido | BUG01 |
| TC03 | Ordenação incorreta | BUG02 |
| TC06 | Falha no checkout | BUG05 |

---

##  Bugs Identificados

| ID | Descrição | Severidade |
|----|----------|-----------|
| BUG01 | Mensagem de erro inconsistente no login | Média |
| BUG02 | Nome do Produto Incorreto na Listagem | Alta |
| BUG03 | Mensagem de erro inconsistente quando expira a sessão | Média |
| BUG04 | Validação do tipo de dados do Postal Code | Média |
| BUG05 | Permite ir para o checkout sem produto selecionado | Alta |

---

## Análise

- Bugs críticos impactam diretamente o fluxo de compra (checkout)
- Problemas de UX nas mensagens de erro
- Inconsistência na listagem de produtos
- Validação de dados incompleta

---

## Impacto no Negócio

| Área | Impacto |
|-----|--------|
| Checkout | Alto (fluxo inválido permitido) |
| Produtos | Alto (informação incorreta) |
| UX | Médio (mensagens inconsistentes) |
| Dados | Médio (validação incorreta) |

---

## Conclusão

- O sistema apresenta falhas críticas no fluxo de checkout
- Problemas de consistência e validação afetam a experiência do usuário
- Recomenda-se priorizar correção dos bugs:
  1. BUG05 - Checkout sem produto
  2. BUG02 - Listagem incorreta
  3. BUG01 - Mensagens de erro

---

## Recomendações

- Implementar validações mais robustas no checkout
- Padronizar mensagens de erro
- Corrigir inconsistência na listagem de produtos
- Expandir automação para fluxos críticos