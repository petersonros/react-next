import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/libs/password";
import { slugify } from "../src/libs/slug";
import { samplePosts } from "./sample-posts";

const prisma = new PrismaClient();

const main = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 8) {
    throw new Error(
      "Defina ADMIN_EMAIL e ADMIN_PASSWORD (mínimo 8 caracteres) no .env."
    );
  }

  // Se o e-mail já existir, vira ADMIN e mantém nome e senha atuais
  const admin = await prisma.user.upsert({
    where: { email },
    update: { role: "ADMIN", active: true },
    create: {
      name: process.env.ADMIN_NAME || "Admin",
      email,
      password: await hashPassword(password),
      role: "ADMIN",
    },
  });

  // Um dia de diferença entre os posts, do mais novo para o mais antigo
  const day = 24 * 60 * 60 * 1000;
  for (const [index, post] of samplePosts.entries()) {
    const slug = slugify(post.title);
    await prisma.post.upsert({
      where: { slug },
      update: {},
      create: {
        ...post,
        slug,
        published: true,
        publishedAt: new Date(Date.now() - index * day),
        authorId: admin.id,
      },
    });
  }

  console.log(`Pronto: ADMIN e ${samplePosts.length} posts de exemplo.`);
};

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
