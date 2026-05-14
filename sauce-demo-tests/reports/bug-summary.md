# Bug Summary

## Quantidade de Bugs

| Severidade | Quantidade |
|-----------|-----------|
| Alta | 2 |
| Média | 3 |
| Baixa | 0 |

---

## Bugs Críticos (Alta Severidade)

### BUG02 - Nome do Produto Incorreto na Listagem
- Impacto: Informação incorreta ao usuário
- Risco: Confusão na escolha do produto / perda de confiança

### BUG05 - Permite ir para o checkout sem produto selecionado
- Impacto: Fluxo de compra inconsistente
- Risco: Quebra de regra de negócio

---

##  Bugs de Severidade Média

- BUG01 → Mensagem de erro inconsistente no login  
- BUG03 → Mensagem inconsistente ao expirar sessão  
- BUG04 → Falha na validação do Postal Code  

---

## Análise Geral

- Total de bugs: 5
- Bugs críticos: 40%
- Bugs médios: 60%

---

##  Impacto no Negócio

| Área | Impacto |
|-----|--------|
| Checkout | Alto (fluxo inválido permitido) |
| UX | Médio (mensagens inconsistentes) |
| Dados | Médio (validação incorreta) |

---

## Conclusão

- Existem falhas críticas no fluxo de compra
- Problemas de consistência na experiência do usuário
- Prioridade de correção deve ser:
  1. Checkout (BUG05)
  2. Listagem de produtos (BUG02)