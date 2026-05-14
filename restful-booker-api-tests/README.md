# Restful Booker API - QA Testing Project

## Sobre o Projeto

Este repositório contém a estratégia e execução de testes para a API Restful Booker, com foco em garantir a qualidade das funcionalidades críticas de autenticação e gestão de reservas.

---

## Objetivo

Validar:

* Fluxo de autenticação
* CRUD de reservas
* Filtros e buscas
* Validação de dados
* Tratamento de erros da API

---

## Tipos de Teste

* Testes funcionais (API)
* Testes negativos
* Testes de regressão
* Testes automatizados

---

## Estrutura do Projeto

* `/docs` → Documentação de QA
* `/evidences` → Prints e gravações
* `/automation` → Scripts automatizados
* `/automation/collection` → Collection JSON (Postman)
* `/automation/config` → Configurações e dados
* `/reports` → Resultados dos testes

---

## Como Executar os Testes Manuais

1. Acesse:
   https://restful-booker.herokuapp.com

2. Utilize o endpoint de autenticação:

* POST `/auth`
* username: admin
* password: password123

3. Execute os cenários descritos em `/docs/test-cases.md`

---

## Métricas

* Cobertura de testes
* Taxa de sucesso
* Bugs encontrados por severidade
* Tempo médio de resposta da API

---

## Evidências

As evidências estão organizadas por funcionalidade dentro da pasta `/evidences`.

---

## Premissas

* API pública sujeita a instabilidade
* Dados não persistentes entre execuções
* Ambiente compartilhado
* Sem autenticação robusta em todos endpoints

---

## Automação

### Postman + Newman

#### Pré-requisitos

* Node.js
* npm
* Newman

#### Instalação

Para instalar o Newman globalmente:

```bash
npm install -g newman
```

#### Variáveis de Ambiente

Este projeto utiliza variáveis de ambiente. Para configuração:

* Acesse a pasta `automation/config`
* Configure o arquivo `environments.json` com:

```
BASE_URL=https://restful-booker.herokuapp.com
USERNAME=admin
PASSWORD=password123
```

#### Execução dos Testes

* Acesse a pasta `automation/` e execute via linha de comando:

```bash
newman run collection/restful-booker.postman_collection.json -e config/environments.json
```

---

## Autor

Elvio Jardini Junior

---
