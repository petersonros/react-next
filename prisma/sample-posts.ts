export const samplePosts = [
  {
    title: "Páginas estáticas que se atualizam ao salvar",
    excerpt:
      "Como este blog serve posts prontos em HTML sem precisar de um novo build a cada edição.",
    content: `Um post é lido muitas vezes e editado poucas. Consultar o banco a cada visita é trabalho repetido, então cada post deste blog vira uma página estática.

## Gerar no primeiro acesso

O \`getStaticPaths\` não lista nenhum post e usa \`fallback: "blocking"\`. A página é criada quando alguém a abre pela primeira vez e fica guardada para as próximas visitas:

\`\`\`ts
export const getStaticPaths = () => ({
  paths: [],
  fallback: "blocking",
});
\`\`\`

Um efeito prático: o build não precisa de conexão com o banco.

## Atualizar ao salvar

Quando um post é criado, editado ou excluído, a rota da API avisa o Next.js:

\`\`\`ts
await res.revalidate(\`/posts/\${slug}\`);
\`\`\`

A página é refeita na hora. Como garantia, ela também se renova depois de uma hora.`,
  },
  {
    title: "Guardando senhas com scrypt",
    excerpt:
      "Por que não basta criptografar uma senha, e como o módulo crypto do Node resolve isso sem dependências.",
    content: `Uma senha nunca deve ser salva como foi digitada. O banco guarda apenas um *hash*: um valor fácil de conferir e muito custoso de reverter.

## Salt

Cada senha recebe um valor aleatório próprio, o *salt*. Assim, duas pessoas com a mesma senha têm hashes diferentes:

\`\`\`ts
const salt = randomBytes(16).toString("hex");
const key = await derive(password, salt);
\`\`\`

## Custo proposital

O scrypt usa bastante memória de propósito. Para um login, isso leva uma fração de segundo. Para quem tenta bilhões de combinações, vira um obstáculo caro.

## Tempo de resposta

A comparação usa \`timingSafeEqual\`, e o hash é calculado mesmo quando o e-mail não existe. Sem isso, uma resposta mais rápida revelaria quais e-mails estão cadastrados.`,
  },
  {
    title: "Permissões se conferem no servidor",
    excerpt:
      "Esconder um botão melhora a interface, mas quem protege os dados é a API.",
    content: `Este blog tem dois perfis: **autores**, que gerenciam os próprios posts, e **administradores**, que gerenciam tudo.

A interface só mostra o que cada pessoa pode fazer, mas isso é conforto, não segurança. Qualquer um pode chamar a API sem passar pela tela.

## A regra dentro da consulta

Em vez de buscar o post e depois verificar o dono, a condição faz parte da busca:

\`\`\`ts
const ownedBy = (user) =>
  user.role === "ADMIN" ? {} : { authorId: user.id };
\`\`\`

Se o post é de outra pessoa, o resultado é o mesmo de um post que não existe.

## Sessão não é permissão

A sessão diz quem é o usuário, mas pode estar desatualizada. Por isso o perfil é lido do banco a cada requisição: quem foi desativado perde o acesso imediatamente.`,
  },
];
