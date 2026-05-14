# Test Execution Report

## Contexto

Execução automatizada da API:
- Restful Booker

Ferramentas:
- Postman
- Newman

Ambiente:
- https://restful-booker.herokuapp.com

---

## Resumo da Execução

| Métrica | Valor |
|--------|------|
| Iterações | 1 |
| Requests | 7 |
| Test Scripts | 7 |
| Assertions | 12 |
| Falhas | 0 |
| Taxa de sucesso | 100% |

---

## Performance

| Métrica | Valor |
|--------|------|
| Tempo total | 2s |
| Tempo médio | 207ms |
| Tempo mínimo | 138ms |
| Tempo máximo | 616ms |

---

## Execução dos Testes

| ID | Descrição | Método | Status | Tempo |
|----|----------|--------|--------|-------|
| TC01 | Auth válido | POST /auth | 200 OK | 616ms |
| TC02 | Auth inválido | POST /auth | 200 OK | 141ms |
| TC03 | Criar reserva | POST /booking | 200 OK | 138ms |
| TC05 | Buscar reserva | GET /booking/{id} | 200 OK | 140ms |
| TC06 | Atualizar reserva | PUT /booking/{id} | 200 OK | 139ms |
| TC07 | Deletar reserva | DELETE /booking/{id} | 201 Created | 139ms |
| TC08 | Segurança sem token | DELETE /booking/{id} | 403 Forbidden | 138ms |

---

## Observações

- Todos os testes foram executados com sucesso (0 falhas)
- Fluxo completo da API validado:
  - Autenticação
  - Criação
  - Consulta
  - Atualização
  - Exclusão
  - Segurança

---

## Pontos de Atenção

### TC02 - Auth inválido
- API retorna status **200 OK** mesmo com erro de autenticação
- Comportamento esperado: **401 Unauthorized ou 403 Forbidden**

Classificado como:
- Bug de contrato HTTP

---

## Análise

- Execução estável e rápida
- Performance consistente (~200ms)
- Cobertura funcional dos principais fluxos da API
- Segurança validada corretamente (TC08)

---

## Conclusão

- A automação apresenta 100% de sucesso na execução
- Fluxos críticos da API estão funcionando corretamente
- Foi identificado problema relevante no contrato de autenticação (TC02)
- Recomenda-se ajuste do status HTTP para cenários de erro

---

## Recomendações

- Corrigir status HTTP da autenticação inválida
- Expandir cobertura para cenários negativos adicionais
- Integrar execução em pipeline CI/CD
- Monitorar performance em cenários de carga

---

## Evidências

- Evidências detalhadas: `/reports/evidences.md`