# TechOS — Gestão de Ordens de Serviço

Projeto acadêmico do Curso Técnico em Desenvolvimento de Sistemas — SENAI PE, Unidade Belo Jardim.

**Autor:** Pedro Henrique Moura Araújo  
**Docente:** Ryan Oliveira  
**Stack:** Node.js, Express, HTML5, CSS3, JavaScript, MySQL, JWT e GitHub Actions.

> Importante: este repositório é uma base funcional de desenvolvimento. Antes da entrega, configure o MySQL, execute os testes, valide todos os fluxos e publique a aplicação em HTTPS. Não declare deploy ou auditorias como concluídos sem executá-los.

## Funcionalidades

- Login com verificação de senha bcrypt e autenticação JWT.
- Painel com indicadores de Ordens de Serviço.
- CRUD de clientes.
- Cadastro/listagem/exclusão de equipamentos vinculados a clientes.
- Abertura, listagem, atualização e exclusão de OS.
- Conclusão de OS com transação MySQL (`BEGIN`, `COMMIT` e `ROLLBACK`).
- Consultas SQL parametrizadas (`?`) para prevenir SQL Injection.
- Interface responsiva, feedback de erros HTTP e máscaras de telefone.
- Documentação OpenAPI em `docs/openapi.yaml` e Swagger UI em `/api-docs`.
- Testes automatizados de autenticação e pipeline GitHub Actions.

## Requisitos

- Node.js 20 ou superior
- MySQL 8+
- Git e conta GitHub
- VS Code (recomendado)

## Instalação local

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/techos-sistema.git
   cd techos-sistema
   ```
2. Instale dependências:
   ```bash
   npm install
   ```
3. Crie o banco executando `docs/schema.sql` no MySQL Workbench ou terminal:
   ```bash
   mysql -u root -p < docs/schema.sql
   ```
4. Copie `.env.example` para `.env` e preencha as credenciais:
   ```bash
   cp .env.example .env
   ```
   No Windows PowerShell:
   ```powershell
   Copy-Item .env.example .env
   ```
5. Defina um `JWT_SECRET` longo e aleatório. Nunca publique `.env`.
6. Gere os dados iniciais:
   ```bash
   npm run seed
   ```
7. Inicie:
   ```bash
   npm run dev
   ```
8. Acesse `http://localhost:3000/login.html` e a documentação em `http://localhost:3000/api-docs`.

## Usuário de demonstração local

Depois de executar `npm run seed`:

- E-mail: `admin@techos.local`
- Senha: `TechOS@2026`

Troque a senha de demonstração antes de qualquer publicação real. Não use essas credenciais em produção.

## Estrutura do projeto

```text
techos-sistema/
├── .github/workflows/ci.yml
├── docs/
│   ├── openapi.yaml
│   ├── schema.sql
│   └── seed.sql
├── src/
│   ├── config/
│   ├── controllers/
│   ├── database/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── views/
│   │   ├── css/
│   │   └── js/services/
│   ├── app.js
│   └── server.js
├── tests/
├── .env.example
├── .gitignore
└── package.json
```

## Endpoints principais

| Método | Endpoint | Finalidade |
|---|---|---|
| POST | `/api/login` | Login e geração do JWT |
| GET | `/api/health` | Saúde da API |
| GET/POST | `/api/clientes` | Listar/criar clientes |
| PUT/DELETE | `/api/clientes/:id` | Atualizar/excluir cliente |
| GET/POST | `/api/equipamentos` | Listar/criar equipamentos |
| DELETE | `/api/equipamentos/:id` | Excluir equipamento |
| GET/POST | `/api/os` | Listar/abrir OS |
| PUT/DELETE | `/api/os/:id` | Atualizar/excluir OS |
| PATCH | `/api/os/:id/concluir` | Concluir OS com transação |

As rotas de clientes, equipamentos e OS exigem `Authorization: Bearer <token>`. O backend retorna 401 para token ausente/inválido, 400 para dados inválidos, 404 para recurso inexistente e 500 para falha inesperada.

## Perfil P4 — Frontend, UI/UX e Fetch

O frontend usa `fetch` assíncrono no módulo `src/views/js/services/api.js`. A função `apiFetch`:
1. inclui o JWT no cabeçalho `Authorization`;
2. interpreta o JSON retornado pela API;
3. verifica `response.ok`;
4. trata separadamente 400, 401, 404 e 500;
5. exibe mensagens compreensíveis e redireciona ao login em caso de 401.

Para demonstrar: provoque um formulário inválido (400), tente acessar rota privada sem token (401) e simule uma indisponibilidade do servidor (500). Explique o `try/catch` e o feedback na tela.

## Testes

```bash
npm test
```

A suíte `tests/auth.test.js` verifica:
- bloqueio HTTP 401 sem token;
- aceitação de token válido;
- rejeição de token inválido.

## Banco de dados

O schema possui quatro tabelas relacionais: `usuarios`, `clientes`, `equipamentos` e `ordens_servico`, com PKs, FKs e índices. O encerramento de OS é transacional. As consultas usam placeholders para evitar SQL Injection.

## GitHub Actions

O workflow `.github/workflows/ci.yml` instala dependências e executa `npm test` em push para `main` e em Pull Requests. Consulte a aba **Actions** para confirmar o resultado real da execução.

## Publicação

A aplicação precisa de um serviço Node.js e um MySQL acessível em nuvem. Configure no provedor as variáveis `PORT`, `NODE_ENV`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` e `CORS_ORIGIN`. Execute `docs/schema.sql` no banco de produção. Não coloque credenciais no código nem no GitHub.

Após o deploy, valide a URL HTTPS, login, CRUD, chamadas API, Swagger e logs. A URL pública deve ser inserida no Classroom junto ao link da Release `v4.0-final`.

## Checklist de homologação antes da banca

- [ ] Banco MySQL criado e schema executado.
- [ ] `npm run seed` executado localmente.
- [ ] Login e logout testados.
- [ ] Clientes, equipamentos e OS testados de ponta a ponta.
- [ ] Testes `npm test` aprovados.
- [ ] GitHub Actions verde.
- [ ] Swagger acessível em `/api-docs`.
- [ ] Layout validado em viewport de 375px.
- [ ] Lighthouse executado; registrar a pontuação real.
- [ ] Aplicação publicada em HTTPS e testada.
- [ ] Release `v4.0-final` publicada.
- [ ] Link do repositório e URL pública enviados no Google Classroom.

## Créditos

Projeto acadêmico TechOS — SENAI PE, Unidade Belo Jardim.
