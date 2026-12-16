import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { getPageUser, loginRedirect } from "@/libs/auth";
import { formatDate } from "@/libs/date";
import { listManagedPosts } from "@/libs/posts";
import styles from "@/styles/Admin.module.css";

type Props = {
  isAdmin: boolean;
  posts: Awaited<ReturnType<typeof listManagedPosts>>;
};

const Admin = ({
  isAdmin,
  posts,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => (
  <Layout title="Painel">
    <div className={styles.heading}>
      <h1>{isAdmin ? "Todos os posts" : "Seus posts"}</h1>
      <div className={styles.headingActions}>
        {isAdmin && <Link href="/admin/usuarios">Usuários</Link>}
        <Link href="/admin/posts/novo" className="button">
          Novo post
        </Link>
      </div>
    </div>

    {posts.length === 0 ? (
      <p>Nenhum post ainda. Crie o primeiro em “Novo post”.</p>
    ) : (
      <ul className={styles.rows}>
        {posts.map((post) => (
          <li key={post.id}>
            <div>
              <Link href={`/admin/posts/${post.id}`} className={styles.title}>
                {post.title}
              </Link>
              <p className="meta">
                {post.author}, alterado em {formatDate(post.updatedAt)}
              </p>
            </div>
            {post.published ? (
              <Link href={`/posts/${post.slug}`}>Ver publicado</Link>
            ) : (
              <span className={styles.draft}>Rascunho</span>
            )}
          </li>
        ))}
      </ul>
    )}
  </Layout>
);

export const getServerSideProps: GetServerSideProps<Props> = async (context) => {
  const user = await getPageUser(context);
  if (!user) return loginRedirect(context);

  return {
    props: {
      isAdmin: user.role === "ADMIN",
      posts: await listManagedPosts(user),
    },
  };
};

export default Admin;
