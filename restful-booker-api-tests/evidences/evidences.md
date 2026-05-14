# Evidências de Testes Automatizados (API)

## Contexto

Execução realizada via Newman utilizando a collection:
- restful-booker.postman_collection.json

Ambiente:
- https://restful-booker.herokuapp.com

---

## Evidências por Caso de Teste

---

### TC01 - Auth válido

**Endpoint:** POST /auth  
**Status:** 200 OK  
**Tempo:** 616ms  

**Validações:**
- ✔ Status 200
- ✔ Retorno de token

**Resultado:**
- Token gerado com sucesso
- Autenticação válida funcionando corretamente

---

### TC02 - Auth inválido

**Endpoint:** POST /auth  
**Status:** 200 OK  
**Tempo:** 141ms  

**Validações:**
- ✔ Retorno de erro lógico
- ✔ Status 200 (comportamento incorreto)

**Resultado:**
- API retorna erro funcional, porém com status HTTP incorreto
- Indica BUG de contrato da API

---

### TC03 - Criar reserva

**Endpoint:** POST /booking  
**Status:** 200 OK  
**Tempo:** 138ms  

**Validações:**
- ✔ Status válido (200/201)
- ✔ Retorno de bookingid

**Resultado:**
- Reserva criada com sucesso
- bookingid gerado corretamente

---

### TC05 - Buscar reserva

**Endpoint:** GET /booking/{id}  
**Status:** 200 OK  
**Tempo:** 140ms  

**Validações:**
- ✔ Status 200
- ✔ Presença de firstname

**Resultado:**
- Dados da reserva retornados corretamente

---

### TC06 - Atualizar reserva

**Endpoint:** PUT /booking/{id}  
**Status:** 200 OK  
**Tempo:** 139ms  

**Validações:**
- ✔ Status 200
- ✔ Nome atualizado

**Resultado:**
- Atualização realizada com sucesso

---

### TC07 - Deletar reserva

**Endpoint:** DELETE /booking/{id}  
**Status:** 201 Created  
**Tempo:** 139ms  

**Validações:**
- ✔ Status válido (201/204)

**Resultado:**
- Reserva removida com sucesso

---

### TC08 - Segurança sem token

**Endpoint:** DELETE /booking/{id}  
**Status:** 403 Forbidden  
**Tempo:** 138ms  

**Validações:**
- ✔ Acesso negado

**Resultado:**
- Controle de segurança funcionando corretamente

---

## Métricas da Execução

| Métrica | Valor |
|--------|------|
| Iterações | 1 |
| Requests | 7 |
| Test Scripts | 7 |
| Assertions | 12 |
| Falhas | 0 |

---

## Performance

| Métrica | Valor |
|--------|------|
| Tempo total | 2s |
| Tempo médio | 207ms |
| Tempo mínimo | 138ms |
| Tempo máximo | 616ms |

---

## Análise

- Todos os testes passaram com sucesso (100%)
- Fluxo completo da API validado (Auth → Booking → Update → Delete)
- Performance estável (tempo médio ~200ms)
- Segurança validada (TC08)

Ponto de atenção:
- TC02 evidencia problema de contrato HTTP (status 200 em erro)

---

## Conclusão

- API funcional nos fluxos principais
- Testes automatizados executados com sucesso
- Evidência clara de cobertura funcional e de segurança
- Identificação de inconsistência na autenticação inválida