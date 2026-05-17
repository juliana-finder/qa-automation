# QA Automation - Cypress

Projeto de automação de testes web desenvolvido com Cypress, utilizando boas práticas de QA, arquitetura organizada e foco em qualidade contínua.

## Objetivo

Este projeto foi criado com o objetivo de demonstrar:
- Estruturação de automação de testes
- Organização de framework E2E
- Boas práticas em Cypress
- Page Object Pattern
- Centralização de seletores
- Reutilização de código
- Cobertura funcional de fluxos críticos

## Tecnologias utilizadas

- Cypress
- JavaScript
- Node.js
- Fixtures
- Custom Commands
- Page Objects

## Estrutura do projeto

```bash
cypress/
├── e2e/
│   ├── login/
│   ├── products/
│   ├── cart/
│   └── checkout/
│
├── fixtures/
│
├── support/
│   ├── pages/
│   ├── selectors/
│   ├── commands.js
│   └── e2e.js
```

## Cenários automatizados

### Login
- Login com sucesso
- Login inválido

### Produtos
- Listagem de produtos
- Adição ao carrinho
- Remoção do carrinho

### Carrinho
- Validação de produto no carrinho
- Carrinho vazio

### Checkout
- Finalização de compra com sucesso

## Padrões utilizados

- Page Object Pattern
- Selectors centralizados
- Fixtures para massa de teste
- Custom Commands
- Separação por domínio funcional

## Como executar o projeto

### Instalar dependências

```bash
npm install
```

### Executar Cypress

```bash
npm run cy:open
```

### Executar testes em modo headless

```bash
npm run cy:run
```


## Autora

Juliana Finder
QA Engineer | Automação de Testes | Qualidade de Software | IA aplicada a QA