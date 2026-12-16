import type { Role } from "@prisma/client";
import type { PostInput } from "@/types/Post";
import prisma from "./prisma";
import { slugify } from "./slug";

export const POSTS_PER_PAGE = 6;

type Viewer = { id: number; role: Role };

// ADMIN acessa todos os posts; USER, apenas os próprios
const ownedBy = (user: Viewer) =>
  user.role === "ADMIN" ? {} : { authorId: user.id };

export const listPublishedPosts = async (page: number) => {
  const where = { published: true };
  const [posts, total] = await prisma.$transaction([
    prisma.post.findMany({
      where,
      skip: (page - 1) * POSTS_PER_PAGE,
      take: POSTS_PER_PAGE,
      orderBy: [{ publishedAt: "desc" }, { id: "desc" }],
      select: {
        slug: true,
        title: true,
        excerpt: true,
        publishedAt: true,
        author: { select: { name: true } },
      },
    }),
    prisma.post.count({ where }),
  ]);

  return {
    posts: posts.map(({ author, publishedAt, ...post }) => ({
      ...post,
      author: author.name,
      publishedAt: publishedAt?.toISOString() ?? null,
    })),
    totalPages: Math.max(1, Math.ceil(total / POSTS_PER_PAGE)),
  };
};

export const getPublishedPost = async (slug: string) => {
  const post = await prisma.post.findFirst({
    where: { slug, published: true },
    select: {
      title: true,
      excerpt: true,
      content: true,
      publishedAt: true,
      author: { select: { name: true } },
    },
  });
  if (!post) return null;

  return {
    ...post,
    author: post.author.name,
    publishedAt: post.publishedAt?.toISOString() ?? null,
  };
};

export const listManagedPosts = async (user: Viewer) => {
  const posts = await prisma.post.findMany({
    where: ownedBy(user),
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      published: true,
      updatedAt: true,
      author: { select: { name: true } },
    },
  });
  return posts.map((post) => ({
    ...post,
    author: post.author.name,
    updatedAt: post.updatedAt.toISOString(),
  }));
};

export const getManagedPost = (id: number, user: Viewer) =>
  prisma.post.findFirst({
    where: { id, ...ownedBy(user) },
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      content: true,
      published: true,
    },
  });

// Acrescenta -2, -3... quando o slug já existe
const uniqueSlug = async (title: string) => {
  const base = slugify(title);
  const found = await prisma.post.findMany({
    where: { slug: { startsWith: base } },
    select: { slug: true },
  });
  const taken = new Set(found.map(({ slug }) => slug));

  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  return slug;
};

export const createPost = async (input: PostInput, authorId: number) =>
  prisma.post.create({
    data: {
      ...input,
      authorId,
      slug: await uniqueSlug(input.title),
      publishedAt: input.published ? new Date() : null,
    },
    select: { id: true, slug: true },
  });

// O slug não muda na edição, para não quebrar links já compartilhados
export const updatePost = async (id: number, input: PostInput) => {
  if (input.published) {
    await prisma.post.updateMany({
      where: { id, publishedAt: null },
      data: { publishedAt: new Date() },
    });
  }
  return prisma.post.update({
    where: { id },
    data: input,
    select: { id: true, slug: true },
  });
};

export const deletePost = (id: number) =>
  prisma.post.delete({ where: { id }, select: { id: true } });

export const parsePostInput = (
  body: unknown
): { input: PostInput } | { error: string } => {
  const { title, excerpt, content, published } = (body ?? {}) as Record<
    string,
    unknown
  >;

  if (
    typeof title !== "string" ||
    typeof excerpt !== "string" ||
    typeof content !== "string" ||
    !title.trim() ||
    !excerpt.trim() ||
    !content.trim()
  ) {
    return { error: "Preencha título, resumo e conteúdo." };
  }
  if (title.length > 150 || excerpt.length > 300 || content.length > 100_000) {
    return { error: "Título, resumo ou conteúdo longo demais." };
  }
  return {
    input: {
      title: title.trim(),
      excerpt: excerpt.trim(),
      content,
      published: published === true,
    },
  };
};
