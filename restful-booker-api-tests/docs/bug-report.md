# Relatório de Bugs

| ID    | Descrição                                                                        | Severidade | Prioridade |
| ----- | -------------------------------------------------------------------------------- | ---------- | ---------- |
| BUG01 | API retorna status 200 mesmo com credenciais inválidas no /auth                  | Alta       | Alta       |
| BUG02 | Criação de reserva aceita payload incompleto (campos obrigatórios não validados) | Alta       | Alta       |
| BUG03 | Endpoint PUT permite atualização sem validação completa dos campos               | Média      | Alta       |
| BUG04 | DELETE retorna status inconsistente (201 em vez de 204/200)                      | Média      | Média      |
| BUG05 | Falta de autenticação adequada em alguns endpoints sensíveis                     | Crítica    | Alta       |
| BUG06 | API não valida tipo de dados corretamente (ex: totalprice como string)           | Alta       | Alta       |
| BUG07 | Possível exposição de dados ao buscar reservas sem filtro                        | Média      | Média      |
| BUG08 | Falta de padronização nas mensagens de erro da API                               | Baixa      | Média      |

---

## 🔎 Detalhamento dos Bugs

---

### BUG01 - Status code incorreto no login inválido

**Endpoint:** POST /auth

**Descrição:**
A API retorna status **200 OK** mesmo quando as credenciais são inválidas.

**Esperado:**

* Status 401 Unauthorized

**Atual:**

* Status 200 com mensagem de erro no body

**Impacto:**

* Pode confundir validações automatizadas
* Quebra padrão REST

---

### BUG02 - Falta de validação de campos obrigatórios

**Endpoint:** POST /booking

**Descrição:**
A API permite criar reservas sem campos obrigatórios como `firstname`.

**Esperado:**

* Status 400 Bad Request
* Validação de schema

**Atual:**

* Reserva criada com dados incompletos

**Impacto:**

* Inconsistência de dados
* Risco de falhas em integrações

---

### BUG03 - Atualização parcial sem validação

**Endpoint:** PUT /booking/{id}

**Descrição:**
Permite atualizar reservas com payload incompleto ou inválido.

**Esperado:**

* Validação completa do payload

**Atual:**

* Atualização aceita mesmo com dados inválidos

**Impacto:**

* Corrupção de dados

---

### BUG04 - Status code inconsistente no DELETE

**Endpoint:** DELETE /booking/{id}

**Descrição:**
Retorna status **201 Created** ao invés de 204 ou 200.

**Esperado:**

* 204 No Content

**Atual:**

* 201 Created

**Impacto:**

* Quebra padrão REST
* Pode impactar automação

---

### BUG05 - Falha de segurança em autenticação

**Endpoint:** PUT/DELETE

**Descrição:**
Alguns endpoints permitem comportamento inconsistente sem validação rigorosa de token.

**Esperado:**

* 403 Forbidden sem token

**Atual:**

* Comportamento inconsistente

**Impacto:**

* Vulnerabilidade de segurança

---

### BUG06 - Falta de validação de tipo de dados

**Endpoint:** POST /booking

**Descrição:**
Campos como `totalprice` aceitam string ao invés de número.

**Esperado:**

* Validação de tipo (number)

**Atual:**

* Aceita string

**Impacto:**

* Dados inválidos no sistema

---

### BUG07 - Exposição de dados sem filtro

**Endpoint:** GET /booking

**Descrição:**
Retorna múltiplos registros sem restrição ou paginação.

**Esperado:**

* Paginação ou filtros obrigatórios

**Atual:**

* Lista completa retornada

**Impacto:**

* Performance
* Segurança (data exposure)

---

### BUG08 - Falta de padronização de erros

**Endpoint:** Geral

**Descrição:**
Mensagens de erro variam sem padrão consistente.

**Esperado:**

* Estrutura padronizada (ex: code + message)

**Atual:**

* Respostas inconsistentes

**Impacto:**

* Dificulta automação e debugging

---
