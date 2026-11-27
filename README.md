# Bíblia — catálogo de livros

Projeto escolar com backend Node.js/Express em arquitetura MVC, Prisma/MariaDB, autenticação JWT e frontend React. O CRUD persistente administra os livros bíblicos.

## Estrutura

- `backend/src/`: app Express, rotas, controllers, models, middleware e configuração.
- `backend/prisma/`: schema, migrations e seed dos 66 livros.
- `frontend/src/components/`: formulários, itens/listagem e mensagens da interface React.
- `docker-compose.yml`: banco MariaDB local de desenvolvimento.

## Requisitos

Node.js 20.19+ (ou 22.12+) e Docker Desktop iniciado. O banco de desenvolvimento fica na porta `3307`.

## Instalação e inicialização

Na raiz do repositório, instale os workspaces, prepare o MariaDB, copie `backend/.env.example` para `backend/.env` e personalize `JWT_SECRET`:

```bash
npm install
npm run db:up
npm run prisma:generate
npm run prisma:migrate --workspace backend
npm run prisma:seed
```

Inicie o backend e o frontend em terminais separados, ambos a partir da raiz:

```bash
npm run dev:backend
```

```bash
npm run dev:frontend
```

A API fica em `http://localhost:3000`, Swagger em `http://localhost:3000/api-docs` e o Vite mostra o endereço da interface. O proxy do Vite encaminha `/livros`, `/usuarios` e `/api-docs` para a API.

Para parar o banco, use `npm run db:down`; os dados permanecem no volume Docker. Para apagar também os dados locais, use `docker compose down -v` (ação destrutiva).

As credenciais e o JWT secret do `.env.example` são somente para desenvolvimento. Não reutilize em produção nem versionne o arquivo `.env`.

## Rotas

- `POST /usuarios/cadastro`: recebe `{ "nome", "email", "senha" }`; senha mínima de 8 caracteres, persistida como hash bcrypt.
- `POST /usuarios/login`: recebe `{ "email", "senha" }`; devolve perfil e JWT com expiração configurável.
- `GET /livros` e `GET /livros/:id`: consulta do catálogo.
- `POST /livros`, `PATCH /livros/:id` e `DELETE /livros/:id`: exigem `Authorization: Bearer <JWT>` emitido pelo login.

O CRUD aceita `nome`, `AT NT` (`AT` ou `NT`) e `quantidadeCapitulos` (inteiro positivo). Dados são persistidos no MariaDB via Prisma. O schema dos livros mantém o contrato da API original.

## Teste manual para apresentação

Use Swagger (`/api-docs`) ou Postman/Insomnia:

1. Cadastre um usuário e faça login; copie o campo `token` da resposta.
2. Em Swagger, clique em **Authorize** e informe o JWT; em Postman, configure `Authorization: Bearer <JWT>`.
3. Crie um livro com `POST /livros`, consulte-o por ID, atualize-o com `PATCH /livros/:id` e remova-o com `DELETE /livros/:id`.
4. Consulte novamente e reinicie a API para demonstrar persistência.
5. Repita uma alteração sem token/ com token inválido (esperado `401`) e busque um ID inexistente (esperado `404`).
6. Na interface React, demonstre cadastro/login, busca/filtros, criar/editar/excluir, sair e mensagens de erro/carregamento/lista vazia.