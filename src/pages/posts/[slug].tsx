import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from "next";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { Markdown } from "@/components/Markdown";
import { formatDate } from "@/libs/date";
import { getPublishedPost } from "@/libs/posts";
import styles from "@/styles/Post.module.css";

type Post = NonNullable<Awaited<ReturnType<typeof getPublishedPost>>>;

const PostPage = ({ post }: InferGetStaticPropsType<typeof getStaticProps>) => (
  <Layout title={post.title} description={post.excerpt}>
    <article>
      <header className={styles.header}>
        <h1>{post.title}</h1>
        <p className={styles.excerpt}>{post.excerpt}</p>
        <p className="meta">
          {post.author}
          {post.publishedAt && `, ${formatDate(post.publishedAt)}`}
        </p>
      </header>
      <Markdown>{post.content}</Markdown>
    </article>
    <p className={styles.back}>
      <Link href="/">Ver todos os posts</Link>
    </p>
  </Layout>
);

// Cada página é gerada no primeiro acesso, então o build não depende do banco
export const getStaticPaths: GetStaticPaths = () => ({
  paths: [],
  fallback: "blocking",
});

// A API revalida a página ao salvar o post; a hora é só uma garantia extra
export const getStaticProps: GetStaticProps<{ post: Post }> = async ({
  params,
}) => {
  const post = await getPublishedPost(String(params?.slug));
  return post
    ? { props: { post }, revalidate: 3600 }
    : { notFound: true, revalidate: 3600 };
};

export default PostPage;
