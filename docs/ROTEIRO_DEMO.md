# Roteiro de demonstração — TechOS

## Pitch de 4 minutos
1. (45s) Apresentar o TechOS, objetivo e stack Node.js/Express, HTML/CSS/JS e MySQL.
2. (2min30s) Demonstrar login, painel, cadastro de cliente, equipamento e abertura/conclusão de OS. No foco P4, destacar responsividade, `fetch`, `async/await` e mensagens de erro.
3. (45s) Comentar o principal desafio: integração frontend/API com autenticação e tratamento consistente de erros.

## Arguição P4 — pergunta individual
**Pergunta:** Como o frontend trata e exibe uma mensagem amigável quando a API retorna erro (400/401/500)?

**Resposta orientadora:** O módulo `src/views/js/services/api.js` centraliza as requisições na função `apiFetch`. Ela faz `fetch`, aguarda a resposta, converte o JSON e verifica `response.ok`. Se a resposta não for bem-sucedida, cria um `ApiError` com status e mensagem. O `catch` de cada tela usa `mostrarFeedback` para exibir o texto ao usuário. No caso 401, o token e os dados da sessão são removidos e o navegador volta ao login, pois a sessão não é mais válida.

## Demonstração técnica
- Abra `src/views/js/services/api.js`.
- Mostre o cabeçalho `Authorization: Bearer`.
- Mostre o tratamento dos status 400, 401, 404 e 500.
- Abra `src/views/js/ordens.js` e mostre o `try/catch` do formulário.
- Faça uma requisição sem token e mostre o 401.
- Faça um cadastro com campo obrigatório vazio e mostre a mensagem de validação.

Não invente resultados: execute os cenários e mostre as respostas reais no navegador/DevTools.
