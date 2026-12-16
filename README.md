# react-next

Projeto de estudos de [Next.js](https://nextjs.org/) com TypeScript, usando o **Pages Router**. Reúne exemplos de roteamento, estratégias de renderização (SSG, ISR, SSR e CSR), rotas de API, banco de dados com Prisma e autenticação com NextAuth.

## Tecnologias

- [Next.js 16](https://nextjs.org/) e [React 18](https://react.dev/)
- [TypeScript 5](https://www.typescriptlang.org/)
- [Prisma 4](https://www.prisma.io/) com MySQL
- [NextAuth.js 4](https://next-auth.js.org/) (provider de credenciais, sessão em JWT)
- [Axios](https://axios-http.com/) e `fetch` para requisições
- CSS Modules

## Pré-requisitos

- Node.js 20.19+, 22.13+ ou 24+
- npm
- Um banco de dados MySQL

## Como executar

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/petersonros/react-next.git
   cd react-next
   npm install
   ```

2. Copie o modelo com `cp .env.example .env` e preencha o `.env`, que não é versionado:

   ```env
   DATABASE_URL="mysql://usuario:senha@localhost:3306/nome_do_banco"
   NEXTAUTH_SECRET="um-valor-aleatorio"
   NEXTAUTH_URL="http://localhost:3000"
   ```

   | Variável          | Descrição                                                                        |
   | ----------------- | -------------------------------------------------------------------------------- |
   | `DATABASE_URL`    | String de conexão do MySQL                                                       |
   | `NEXTAUTH_SECRET` | Chave que protege o token de sessão (gere uma com `openssl rand -base64 32`)      |
   | `NEXTAUTH_URL`    | URL da aplicação; opcional em desenvolvimento                                    |

3. Crie as tabelas no banco:

   ```bash
   npx prisma db push
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse [http://localhost:3000](http://localhost:3000). Para entrar, cadastre um usuário em `/usuarios/novo` e use o e-mail e a senha dele em `/login`.

Usuários criados antes de existir o campo de senha não conseguem entrar: remova-os pelo `npx prisma studio` e cadastre-os de novo. Também é por lá que se muda o `role` de alguém para `ADMIN`.

## Scripts

| Comando             | Descrição                                                             |
| ------------------- | --------------------------------------------------------------------- |
| `npm run dev`       | Inicia o servidor de desenvolvimento                                  |
| `npm run build`     | Gera a versão de produção                                           |
| `npm start`         | Serve a versão gerada pelo build                                      |
| `npm run lint`      | Verifica o código com o ESLint                                        |
| `npx prisma studio` | Abre uma interface para visualizar e editar o banco                   |

## Páginas

| Rota                    | O que demonstra                                                        |
| ----------------------- | ---------------------------------------------------------------------- |
| `/`                     | Página inicial, com login e logout via `useSession`                    |
| `/sobre`                | Estado com `useState` (contador) e navegação com `Link`                |
| `/sobre/[slug]`         | Rota dinâmica, `router.push`, `router.replace` e eventos de rota       |
| `/sobre/[slug]/idade`   | Rota aninhada dentro de uma rota dinâmica                              |
| `/blog`                 | ISR: `getStaticProps` com `revalidate` de 2 horas                      |
| `/blog/[id]`            | SSG: `getStaticPaths` e `getStaticProps`                               |
| `/todo_CSR`             | Busca de dados no cliente com `useEffect`                              |
| `/todo_SSR`             | Busca de dados no servidor com `getServerSideProps`                    |
| `/usuarios`             | Lista paginada do banco; redireciona para `/` sem sessão               |
| `/usuarios/novo`        | Cadastro de usuário com `fetch`                                        |
| `/usuarios/indexAxios`  | Versão da listagem com Axios; também exige sessão                      |
| `/usuarios/novoAxios`   | Versão do cadastro com Axios                                           |
| `/login`                | Formulário de login com NextAuth                                       |
| `/js-form`              | Formulário enviado com JavaScript para `/api/form`                     |
| `/exemplo`              | Uso do componente `Layout`                                             |
| `/home` e `/signup`     | Telas em construção de um app de finanças                              |

Os dados do blog e das tarefas vêm da API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

## API

| Método     | Rota                  | Acesso                     | Descrição                                           |
| ---------- | --------------------- | -------------------------- | --------------------------------------------------- |
| `GET`      | `/api/users?page=1`   | Com sessão                 | Lista usuários ativos, 5 por página                 |
| `POST`     | `/api/users`          | Público                    | Cria um usuário (`name`, `email`, `password`)       |
| `GET`      | `/api/users/[id]`     | Com sessão                 | Retorna um usuário ativo                            |
| `PUT`      | `/api/users/[id]`     | Próprio usuário ou `ADMIN` | Altera `name` e/ou `active` (`"true"`, `"false"`, `"1"`, `"0"`) |
| `DELETE`   | `/api/users/[id]`     | Próprio usuário ou `ADMIN` | Remove um usuário                                   |
| `POST`     | `/api/form`           | Público                    | Recebe `first` e `last` e retorna o nome completo   |
| `GET/POST` | `/api/auth/*`         | Público                    | Rotas do NextAuth                                   |
| `GET`      | `/api/ping`, `/api/hello`, `/api/teste` | Público  | Respostas fixas, para teste                         |

Exemplo:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Maria", "email": "maria@email.com", "password": "uma-senha-longa"}'
```

## Banco de dados

O schema fica em `prisma/schema.prisma`:

- **User** (`users`): `id`, `name`, `email` (único), `password` (hash), `createdAt`, `active` e `role` (`USER` ou `ADMIN`)
- **Photo** (`photos`): `id`, `url`, `legend` e `userId`; ainda não é usado pela aplicação

## Estrutura

```text
prisma/            Schema do banco de dados
public/            Imagens e ícones
src/
├── components/    Componentes reutilizáveis (Layout, Navbar, MyButton...)
├── libs/          Prisma, acesso aos usuários, senhas e sessão
├── pages/         Páginas da aplicação
│   └── api/       Rotas de API
├── styles/        Estilos globais e CSS Modules
├── types/         Tipos TypeScript
└── utils/         Links de navegação e dados estáticos
```

O alias `@/` aponta para `src/`.

## Segurança

- As senhas são salvas com hash (scrypt e salt aleatório) e nunca são devolvidas pela API.
- O `.env` fica fora do Git; use o `.env.example` como modelo.
- O cadastro é aberto e não há limite de tentativas de login nem verificação de e-mail. Adicione essas proteções antes de publicar a aplicação.
