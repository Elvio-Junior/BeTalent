# Plano de Testes - Sauce Demo

## 1. Objetivo
Validar as funcionalidades críticas da plataforma Sauce Demo, garantindo qualidade, usabilidade e integridade do fluxo de compra.

## 2. Escopo

### Em escopo:
- Login com diferentes usuários
- Listagem de produtos
- Filtros e ordenação
- Carrinho de compras
- Checkout 
- Logout    
- Navegação entre páginas

### Fora do escopo:
- Integrações externas
- Testes de backend/API
- Testes de performance avançados

---

## 3. Estratégia de Teste

- Tipo: Testes Funcionais (UI)
- Técnica: Caixa preta
- Abordagem:
  - Baseada em risco
  - Testes exploratórios + roteirizados

---

## 4. Níveis de Teste

- Teste de Sistema (UI)
- Testes exploratórios
- Testes de regressão (manual ou automatizado)

---

## 5. Critérios de Entrada

- Aplicação disponível
- Usuários de teste válidos
- Ambiente acessível

## 6. Critérios de Saída

- 100% dos testes executados
- ≥ 95% de sucesso
- Bugs críticos resolvidos

---

## 7. Ambiente

- Navegador: Chrome
- SO: Windows
- URL: https://www.saucedemo.com/

---

## 8. Riscos

| Risco | Impacto | Mitigação |
|------|--------|----------|
| Instabilidade do site | Alto | Reexecução |
| Dados inconsistentes | Médio | Reset de sessão |
| Falha em login | Alto | Testar usuários padrão |

---

## 9. Cronograma

| Atividade | Tempo |
|----------|------|
| Planejamento | 1 dia |
| Execução | 2 dias |
| Reporte | 1 dia |

---

## 10. Métricas

- Taxa de sucesso
- Número de bugs
- Severidade dos bugs