import type { GetServerSideProps } from "next";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { formatDate } from "@/libs/date";
import { listPublishedPosts } from "@/libs/posts";
import type { PostSummary } from "@/types/Post";
import styles from "@/styles/Home.module.css";

type Props = {
  posts: PostSummary[];
  page: number;
  totalPages: number;
};

const Home = ({ posts, page, totalPages }: Props) => (
  <Layout title={page > 1 ? `Página ${page}` : undefined}>
    <section className={styles.intro}>
      <h1>Anotações sobre desenvolvimento web</h1>
      <p>O que aprendo construindo com Next.js, TypeScript e bancos de dados.</p>
    </section>

    {posts.length === 0 && <p>Nenhum post publicado ainda.</p>}

    <ul className={styles.list}>
      {posts.map((post) => (
        <li key={post.slug}>
          <article>
            <h2>
              <Link href={`/posts/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
            <p className="meta">
              {post.author}
              {post.publishedAt && `, ${formatDate(post.publishedAt)}`}
            </p>
          </article>
        </li>
      ))}
    </ul>

    {totalPages > 1 && (
      <nav className={styles.pagination} aria-label="Paginação">
        {page > 1 ? (
          <Link href={page === 2 ? "/" : `/?pagina=${page - 1}`}>
            Mais recentes
          </Link>
        ) : (
          <span />
        )}
        <span className="meta">
          Página {page} de {totalPages}
        </span>
        {page < totalPages ? (
          <Link href={`/?pagina=${page + 1}`}>Mais antigos</Link>
        ) : (
          <span />
        )}
      </nav>
    )}
  </Layout>
);

export const getServerSideProps: GetServerSideProps<Props> = async ({
  query,
}) => {
  const page = Number(query.pagina ?? 1);
  if (!Number.isInteger(page) || page < 1 || page > 100_000) {
    return { notFound: true };
  }

  const { posts, totalPages } = await listPublishedPosts(page);
  if (page > totalPages) return { notFound: true };

  return { props: { posts, page, totalPages } };
};

export default Home;
