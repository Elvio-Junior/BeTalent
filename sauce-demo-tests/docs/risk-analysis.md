#  Análise de Riscos

##  Objetivo
Identificar, avaliar e mitigar riscos que possam comprometer a qualidade da aplicação e a experiência do usuário final.

## Matriz de Riscos

| Risco                          | Impacto | Mitigação |
|--------------------------------|--------|----------|
| Falha no checkout              | Alto   | Testes de fluxo completo + validação de dados obrigatórios |
| Problemas de autenticação      | Alto   | Testar usuários válidos/inválidos + validação de mensagens |
| Inconsistência no carrinho     | Alto   | Testes de adição/remoção + validação de persistência |
| Falha na ordenação de produtos | Médio  | Testes com diferentes critérios de ordenação |
| Problemas de navegação         | Médio  | Testes de navegação entre páginas e links |
| Sessão expirada inesperada     | Médio  | Testes de timeout e comportamento de sessão |
| Dados inválidos no checkout    | Alto   | Testes de validação de formulário |
| Performance lenta              | Médio  | Monitoramento via DevTools + testes básicos de carga |