# Sugestões de Melhoria

* Padronizar os status codes da API (ex: usar 401 para autenticação inválida)
* Implementar validação de campos obrigatórios no endpoint de criação de reservas
* Validar tipos de dados no payload (ex: garantir que totalprice seja numérico)
* Padronizar estrutura de respostas de erro (code + message)
* Implementar autenticação obrigatória em todos endpoints sensíveis
* Adicionar paginação no endpoint de listagem de reservas
* Melhorar logs de erro para facilitar debugging
* Implementar rate limiting para evitar abuso da API
* Criar documentação mais detalhada dos endpoints e contratos
* Adicionar testes automatizados no pipeline CI/CD
