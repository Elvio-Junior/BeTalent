# Sauce Demo - QA Testing Project

## Sobre o Projeto

Este repositório contém a estratégia e execução de testes para a aplicação Sauce Demo, com foco em garantir a qualidade das funcionalidades críticas do fluxo de e-commerce.

---

## Objetivo

Validar:

* Fluxo de autenticação
* Gerenciamento de produtos
* Carrinho de compras
* Checkout
* Navegação

---

## Tipos de Teste

* Testes funcionais (UI)
* Testes exploratórios
* Testes de regressão
* Testes automatizados

---

## Estrutura do Projeto

* `/docs` → Documentação de QA
* `/evidences` → Prints e gravações
* `/automation` → Scripts automatizados
* `/reports` → Resultados dos testes

---

## Como Executar os Testes Manuais

1. Acesse:
   https://www.saucedemo.com/

2. Utilize o usuário:

* standard_user
* locked_out_user
* problem_user

3. Execute os cenários descritos em `/docs/test-cases.md`

---

## Métricas

* Cobertura de testes
* Taxa de sucesso
* Bugs encontrados por severidade

---

## Evidências

As evidências estão organizadas por funcionalidade dentro da pasta `/evidences`.

---

## Premissas

* Ambiente estável
* Dados fixos
* Sem integração externa

---

## Automação

### Cypress

#### Pré-requisitos

- NodeJs 24.15.0
- npm 11.12.1
- Cypress 15.14.2

#### Instalação

Para instalar os recursos necessários digite  na pasta `automation` do projeto o comando `npm install`

#### Variaveis de Ambiente

Este projeto foi configurado para utilizar variaveis de ambiente. Para o correto funcionamento deve-se:
- na pasta `automation`, criar um arquivo com nome `.env.dev`
- o arquivo `.env.dev` com o conteudo abaixo:

`
BASE_URL=https://www.saucedemo.com
PASSWORD=secret_sauce
`

#### Execução dos Testes

Existe algumas maneiras de executar os testes, sendo:
- Interface Gráfica: `npm run cy-open:dev`
- Linha de Comando sem gravação de video dos testes: `npm run cy-run:dev`    

---

## Autor

Elvio Jardini Junior