# Blog em Next.js

Blog completo com área pública, painel de escrita e controle de permissões, feito com Next.js, TypeScript, Prisma e MySQL.

![Página inicial com a lista de posts](docs/home.png)

## Funcionalidades

- Lista de posts com paginação e página de leitura
- Painel para criar, editar, publicar e excluir posts em Markdown, com pré-visualização
- Rascunhos, visíveis apenas no painel
- Dois perfis: **autor**, que gerencia os próprios posts, e **administrador**, que gerencia todos os posts e os usuários
- Layout responsivo, com tema claro e escuro conforme o sistema

| Leitura | Painel | Editor |
| ------- | ------ | ------ |
| ![Página de um post](docs/post.png) | ![Painel com a lista de posts](docs/painel.png) | ![Editor de posts](docs/editor.png) |

## Tecnologias

- [Next.js 16](https://nextjs.org/) (Pages Router), [React 18](https://react.dev/) e [TypeScript](https://www.typescriptlang.org/)
- [Prisma 4](https://www.prisma.io/) com MySQL
- [NextAuth.js 4](https://next-auth.js.org/), com login por e-mail e senha
- [react-markdown](https://github.com/remarkjs/react-markdown) e CSS Modules

## Decisões técnicas

- **Posts estáticos, sempre atuais:** cada post é gerado no primeiro acesso (ISR) e revalidado pela API ao ser salvo. O build não depende do banco.
- **Permissões no servidor:** cada requisição ao painel ou à API lê o usuário do banco, então desativar alguém ou mudar seu perfil vale na hora.
- **Senhas com scrypt:** salt aleatório por usuário, comparação em tempo constante e nenhuma dependência extra.
- **Links estáveis:** o endereço do post é criado a partir do título e não muda quando o título é editado.
- **Markdown sem HTML:** o HTML escrito em um post não é renderizado, o que evita XSS.

## Como executar

Requisitos: Node.js 20.19+, 22.13+ ou 24+, e um banco MySQL.

1. Na pasta do projeto, instale as dependências e crie o `.env`:

   ```bash
   npm install
   cp .env.example .env
   ```

2. Preencha o `.env`:

   | Variável                                      | Descrição                                           |
   | --------------------------------------------- | --------------------------------------------------- |
   | `DATABASE_URL`                                | Conexão com o MySQL                                 |
   | `NEXTAUTH_SECRET`                             | Chave da sessão; gere com `openssl rand -base64 32` |
   | `NEXTAUTH_URL`                                | URL da aplicação; opcional em desenvolvimento       |
   | `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Administrador criado no próximo passo               |

3. Crie as tabelas, o administrador e os posts de exemplo:

   ```bash
   npx prisma db push
   npx prisma db seed
   ```

4. Inicie com `npm run dev` e acesse [localhost:3000](http://localhost:3000). O painel fica em `/admin`.

## Scripts

| Comando              | Descrição                           |
| -------------------- | ----------------------------------- |
| `npm run dev`        | Servidor de desenvolvimento         |
| `npm run build`      | Gera a versão de produção           |
| `npm start`          | Serve a versão de produção          |
| `npm run lint`       | Verifica o código com o ESLint      |
| `npx prisma db seed` | Cria o administrador e os exemplos  |

## API

| Método   | Rota              | Acesso                 | Descrição                  |
| -------- | ----------------- | ---------------------- | -------------------------- |
| `POST`   | `/api/posts`      | Autor ou administrador | Cria um post               |
| `PUT`    | `/api/posts/[id]` | Dono ou administrador  | Edita um post              |
| `DELETE` | `/api/posts/[id]` | Dono ou administrador  | Exclui um post             |
| `POST`   | `/api/users`      | Administrador          | Cria um usuário            |
| `PATCH`  | `/api/users/[id]` | Administrador          | Ativa ou desativa a pessoa |

## Estrutura

```text
docs/             Capturas de tela
prisma/           Schema do banco e dados de exemplo
src/
├── components/   Layout, editor de posts e Markdown
├── libs/         Acesso ao banco, autenticação, senhas e utilitários
├── pages/        Páginas públicas, painel (admin/) e rotas de API (api/)
├── styles/       Estilos globais e CSS Modules
└── types/        Tipos compartilhados
```

## Limitações

O projeto é um portfólio e não está publicado. Antes de ir para produção, faltariam limite de tentativas de login e recuperação de senha.
