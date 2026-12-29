## Sobre o projeto

Implementação do [TabNews](https://www.tabnews.com.br) feita com agentes de IA, para aplicar os conceitos das aulas do [curso.dev](https://curso.dev).

## Ambiente

Use a versão do Node definida no `.nvmrc`: rode `nvm use` antes de qualquer comando do projeto.

## Comandos

Os comandos disponíveis estão nos `scripts` do `package.json`:

```bash
npm install
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # serve o build de produção
npm run lint    # verifica o código com ESLint (lint:fix corrige)
npm run format  # formata os arquivos com Prettier (format:check só verifica)
npm test        # roda os testes com Vitest (test:watch para modo watch)
npm run services:up    # sobe o PostgreSQL local no Docker (services:stop/services:down)
```

## Arquitetura

Aplicação Next.js com App Router, escrita em JavaScript. As rotas ficam em `app/`.

- Banco de dados: PostgreSQL 19.0 no Docker, definido em `infra/compose.yaml`. As credenciais locais ficam em `.env.development` (porta 5433 no host).
- Acesso ao banco: `infra/database.js`. Se `DATABASE_URL` existir (ex.: Neon na Vercel), ela é usada com SSL no lugar das variáveis `POSTGRES_*`. O alias `@/` aponta para a raiz do projeto.
- API: rotas em `app/api/v1/`. `GET /api/v1/status` retorna a data e hora atual e a versão, o máximo de conexões e as conexões abertas do banco.

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de verdade (nada de mocks).
- Os testes ficam em `tests/integracao/`, espelhando o caminho da rota (ex.: `tests/integracao/api/v1/status/get.test.js`).
- `tests/orquestrador.js` (globalSetup do Vitest) sobe o banco, espera ele ficar pronto e inicia o `next dev` se o servidor ainda não estiver rodando em `localhost:3000`.

## Convenções

- Código e textos da interface em português, incluindo nomes de variáveis e funções.
- Site em `pt-BR`.

## Fluxo de trabalho (GitHub Flow)

- Nunca faça commit direto na `main`: toda mudança entra por branch e Pull Request.
- Sempre crie a branch a partir da `main` atualizada: `git switch main && git pull --ff-only`, depois `git switch -c nome-da-branch`.
- Só faça o merge com os checks do CI passando.
- Depois do merge, apague a branch local e a remota para não deixar nada pendurado: `gh pr merge --merge --delete-branch`, depois `git switch main && git pull --ff-only --prune`. Confira com `git branch -a`.
