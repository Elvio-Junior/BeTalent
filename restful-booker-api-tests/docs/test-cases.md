# Casos de Teste - Restful Booker API

## Objetivo

Validar as principais funcionalidades da API Restful Booker, garantindo que os fluxos de autenticação, gestão de reservas e tratamento de erros funcionem conforme esperado.

---

## Tabela Resumida

| ID   | Cenário   | Caso de Teste          | Passos                       | Resultado Esperado |
| ---- | --------- | ---------------------- | ---------------------------- | ------------------ |
| TC01 | Auth      | Login válido           | Enviar credenciais válidas   | Retorna token      |
| TC02 | Auth      | Login inválido         | Enviar credenciais inválidas | Erro 401           |
| TC03 | Booking   | Criar reserva válida   | Enviar payload completo      | Reserva criada     |
| TC04 | Booking   | Criar reserva inválida | Enviar payload incompleto    | Erro 400           |
| TC05 | Booking   | Buscar reserva         | GET booking                  | Retorna dados      |
| TC06 | Booking   | Atualizar reserva      | PUT booking                  | Reserva atualizada |
| TC07 | Booking   | Deletar reserva        | DELETE booking               | Reserva removida   |
| TC08 | Segurança | Acesso sem token       | Executar endpoint protegido  | Erro 403           |

---

## Matriz de Rastreabilidade

| Funcionalidade | Cenário | Casos de Teste               |
| -------------- | ------- | ---------------------------- |
| Autenticação   | Login   | TC01, TC02                   |
| Reservas       | CRUD    | TC03, TC04, TC05, TC06, TC07 |
| Segurança      | Acesso  | TC08                         |

---

# TC01 - Autenticação válida

## Pré-condição

* API disponível
* Endpoint `/auth` acessível

## Dados de teste

```json
{
  "username": "admin",
  "password": "password123"
}
```

## Passos

1. Enviar requisição POST para `/auth`
2. Informar credenciais válidas

## Resultado esperado

* Status code 200
* Retorno de token válido
* Estrutura JSON correta

## Pós-condição

* Token disponível para uso

---

# TC02 - Autenticação inválida

## Pré-condição

* API disponível

## Dados de teste

```json
{
  "username": "invalid",
  "password": "invalid"
}
```

## Passos

1. Enviar requisição POST `/auth` com dados inválidos

## Resultado esperado

* Status code 200 (API real retorna 200 com erro lógico)
* Mensagem de erro no body (ex: "Bad credentials")

## Pós-condição

* Nenhum token válido gerado

---

# TC03 - Criar reserva válida

## Pré-condição

* API disponível

## Dados de teste

```json
{
  "firstname": "Joao",
  "lastname": "Silva",
  "totalprice": 100,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2024-01-01",
    "checkout": "2024-01-10"
  },
  "additionalneeds": "Breakfast"
}
```

## Passos

1. Enviar POST `/booking`
2. Informar payload válido

## Resultado esperado

* Status code 200/201
* ID da reserva gerado
* Dados persistidos

## Pós-condição

* Reserva criada

---

# TC04 - Criar reserva com dados inválidos

## Pré-condição

* API disponível

## Dados de teste

```json
{
  "lastname": "Silva"
}
```

## Passos

1. Enviar POST `/booking` sem campos obrigatórios

## Resultado esperado

* Status code 400 (ou comportamento inconsistente → bug)
* Mensagem de erro

## Pós-condição

* Reserva NÃO criada

---

# TC05 - Buscar reserva

## Pré-condição

* Reserva existente

## Dados de teste

* bookingid válido

## Passos

1. Enviar GET `/booking/{id}`

## Resultado esperado

* Status code 200
* Retorno dos dados corretos

## Pós-condição

* Nenhuma alteração

---

# TC06 - Atualizar reserva

## Pré-condição

* Reserva existente
* Token válido

## Dados de teste

* Payload atualizado

## Passos

1. Enviar PUT `/booking/{id}`
2. Informar token

## Resultado esperado

* Status code 200
* Dados atualizados corretamente

## Pós-condição

* Reserva atualizada

---

# TC07 - Deletar reserva

## Pré-condição

* Reserva existente
* Token válido

## Dados de teste

* bookingid válido

## Passos

1. Enviar DELETE `/booking/{id}`

## Resultado esperado

* Status code 201 ou 204
* Reserva removida

## Pós-condição

* Registro deletado

---

# TC08 - Acesso sem autenticação

## Pré-condição

* Endpoint protegido

## Dados de teste

* Sem token

## Passos

1. Executar PUT ou DELETE sem token

## Resultado esperado

* Status code 403 Forbidden
* Acesso negado

## Pós-condição

* Nenhuma alteração na reserva

---
