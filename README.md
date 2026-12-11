# 💈 RockShaver · Testes E2E com Cypress e Docker

![Cypress](https://img.shields.io/badge/Cypress-17202C?style=flat-square&logo=cypress&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)

Testes E2E com **Cypress** do fluxo de **pré-cadastro de clientes** de uma aplicação web de barbearia. Toda a aplicação (web, API e banco MongoDB) sobe localmente com **Docker Compose**.

## 🎯 Cenários cobertos

| Cenário | Resultado esperado |
|---|---|
| Pré-cadastro com dados válidos | Cliente cadastrado com sucesso |
| Campos obrigatórios em branco | Mensagens de validação exibidas |
| Apenas o primeiro nome | Cadastro bloqueado |
| E-mail em formato inválido | Cadastro bloqueado |

## 🧱 Estrutura

~~~
web/cypress/
├── e2e/pre-cadastro.cy.js     # Cenários de teste
└── support/
    ├── pages/                 # Page Objects (home, pré-cadastro, header)
    └── actions/               # Ações reutilizáveis do fluxo
~~~

## ▶️ Como executar

~~~bash
# 1. Subir a aplicação
docker compose up -d

# 2. Rodar os testes
cd web
npm install
npx cypress run
~~~

---

Feito por **Matheus Schon** · [LinkedIn](https://www.linkedin.com/in/matheusschon)
