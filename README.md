# EduPlat - Arquitetura MVC com Vanilla JS

Este projeto contém a plataforma EduPlat estruturada seguindo o padrão MVC (Model-View-Controller) rigoroso e utilizando ES Modules nativos do JavaScript puro, sem dependências de frameworks.

## Estrutura do Projeto
- **`models/`**: Contém as definições de classes (entidades) do sistema isolando atributos.
- **`db/`**: Mantém o estado simulado do banco de dados na memória.
- **`utils/`**: Funções utilitárias puras sem envolvimento de regras de negócios.
- **`services/`**: Concentra toda a lógica e validações complexas. Mutações interagem com o banco e garantem a integridade dos dados, sem tocar no DOM.
- **`controllers/`**: Faz atuações como "glue code" ouvindo a view e comandando o service, e retornando ações visuais de sucesso ou erro, sem conter as regras do negócio. O `AppController.js` orquestra o roteamento SPA.
- **`views/`**: Funções geradoras exclusivas da interface com renderização usando recursos nativos do browser sem lógica de modelo acoplada.

## Como Executar
Como o projeto utiliza a arquitetura ES Modules (`import/export`), diretrizes de segurança (CORS) em muitos navegadores bloqueiam a execução de arquivos puramente locais rodados a partir de duplo-cliques em diretórios `file://`.

**Para rodar a aplicação:**
1. Instale a extensão **Live Server** no seu Visual Studio Code.
2. Abra a pasta `eduPlat`.
3. Clique com o botão direito no `index.html` e escolha "Open with Live Server" (Ou clique no botão *Go Live* no rodapé). A aplicação abrirá inteiramente funcional na porta local, preenchida com a simulação do Seed (dados).
