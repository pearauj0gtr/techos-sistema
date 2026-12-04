# Arquitetura TechOS

```mermaid
flowchart TD
  A[Navegador: HTML CSS JavaScript] -->|HTTP JSON / fetch| B[API Node.js / Express]
  B --> C[Rotas]
  C --> D[Controllers]
  D --> E[Models]
  E -->|mysql2 com Prepared Statements| F[(MySQL)]
  C --> G[Middleware JWT]
```

A interface é servida pelo Express e consome endpoints REST com `fetch`. As rotas privadas passam pelo middleware JWT. Controllers validam entradas e delegam persistência aos models. O MySQL armazena usuários, clientes, equipamentos e ordens de serviço.
