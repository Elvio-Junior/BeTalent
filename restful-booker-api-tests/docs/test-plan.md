# Plano de Testes - Restful Booker API

## 1. Objetivo

Validar as funcionalidades da API Restful Booker, garantindo a integridade das operações de reservas, autenticação e tratamento de erros.

---

## 2. Escopo

### Em escopo:

* Autenticação de usuários
* CRUD de reservas (Create, Read, Update, Delete)
* Filtros e buscas de reservas
* Validação de campos obrigatórios
* Tratamento de erros da API

### Fora do escopo:

* Interface gráfica (UI)
* Integrações externas
* Testes avançados de performance (opcional/diferencial)

---

## 3. Estratégia de Teste

* Tipo: Testes Funcionais (API)
* Técnica: Caixa preta
* Abordagem:

  * Baseada em risco
  * Testes exploratórios + roteirizados
  * Testes negativos para validação de erros

---

## 4. Níveis de Teste

* Teste de Sistema (API)
* Testes de integração (fluxo completo de reservas)
* Testes de regressão (manual ou automatizado)

---

## 5. Critérios de Entrada

* API disponível e acessível
* Collection configurada no Postman
* Ambiente configurado
* Credenciais válidas disponíveis

## 6. Critérios de Saída

* 100% dos testes executados
* ≥ 95% de sucesso
* Nenhum bug crítico em aberto
* Relatório de testes finalizado

---

## 7. Ambiente

* Ferramenta: Postman / Newman
* Linguagem: JavaScript (scripts)
* SO: Windows / Linux
* URL: https://restful-booker.herokuapp.com

---

## 8. Riscos

| Risco                 | Impacto | Mitigação                      |
| --------------------- | ------- | ------------------------------ |
| Instabilidade da API  | Alto    | Reexecução                     |
| Dados inconsistentes  | Médio   | Validação de payload           |
| Falha de autenticação | Alto    | Testes de segurança            |
| Limitação de ambiente | Médio   | Uso de mocks/dados controlados |

---

## 9. Cronograma

| Atividade        | Tempo  |
| ---------------- | ------ |
| Planejamento     | 1 dia  |
| Design de testes | 1 dia  |
| Execução         | 2 dias |
| Reporte          | 1 dia  |

---

## 10. Métricas

* Taxa de sucesso dos testes
* Número de bugs encontrados
* Severidade dos bugs
* Tempo médio de resposta da API

---
