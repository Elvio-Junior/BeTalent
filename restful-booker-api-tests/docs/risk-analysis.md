# Análise de Riscos

## Objetivo

Identificar, avaliar e mitigar riscos que possam comprometer a qualidade da API Restful Booker, a integridade dos dados e a segurança das operações.

---

## Matriz de Riscos

| Risco                                             | Impacto | Mitigação                                                         |
| ------------------------------------------------- | ------- | ----------------------------------------------------------------- |
| Falha na autenticação (token inválido ou bypass)  | Alto    | Testes de segurança + validação obrigatória de token              |
| Criação de reservas com dados inválidos           | Alto    | Testes negativos + validação de schema                            |
| Inconsistência de status code (ex: 200 para erro) | Alto    | Validação em testes automatizados + documentação do comportamento |
| Atualização de reservas com dados incompletos     | Alto    | Testes de PUT com validação completa                              |
| Exclusão de reservas sem autenticação             | Crítica | Testes de autorização (403)                                       |
| Exposição de dados via endpoint GET sem filtro    | Médio   | Testes de segurança + validação de retorno                        |
| Falta de validação de tipo de dados               | Alto    | Testes de payload inválido                                        |
| Performance degradada em múltiplas requisições    | Médio   | Testes de carga (Newman/K6)                                       |
| Instabilidade da API (ambiente público)           | Alto    | Reexecução + retry strategy                                       |
| Falta de padronização nas respostas da API        | Médio   | Padronização via documentação + assertions                        |

---
