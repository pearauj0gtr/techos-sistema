# Requisitos Não Funcionais — TechOS

- **RNF01 [Desempenho]:** endpoints comuns devem responder em até 250 ms no ambiente de homologação, sob carga controlada de 50 requisições simultâneas; medir e registrar.
- **RNF02 [Segurança]:** senhas devem ser armazenadas com hash bcrypt, custo mínimo 10.
- **RNF03 [Segurança]:** rotas privadas devem exigir JWT Bearer com expiração configurada em 8 horas.
- **RNF04 [Acessibilidade]:** formulários devem possuir labels associados e navegação por teclado; meta Lighthouse Acessibilidade >= 85, a validar.
- **RNF05 [Compatibilidade]:** interface deve funcionar em navegadores modernos desktop e mobile.
- **RNF06 [Responsividade]:** layout deve se adaptar a viewport de 375 px sem rolagem horizontal da página.
- **RNF07 [Confiabilidade]:** falhas HTTP devem gerar mensagens compreensíveis e não expor stack traces ao usuário.
- **RNF08 [Manutenibilidade]:** backend deve separar rotas, controllers, models, middlewares e configuração.
