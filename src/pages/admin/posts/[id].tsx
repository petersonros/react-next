import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { Layout } from "@/components/Layout";
import { PostForm } from "@/components/PostForm";
import { getPageUser, loginRedirect } from "@/libs/auth";
import { getManagedPost } from "@/libs/posts";
import type { PostInput } from "@/types/Post";

type Props = { id: number; initial: PostInput };

const EditarPost = ({
  id,
  initial,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => (
  <Layout title="Editar post">
    <h1>Editar post</h1>
    <PostForm key={id} id={id} initial={initial} />
  </Layout>
);

export const getServerSideProps: GetServerSideProps<Props> = async (context) => {
  const user = await getPageUser(context);
  if (!user) return loginRedirect(context);

  const id = Number(context.params?.id);
  const post = Number.isInteger(id) ? await getManagedPost(id, user) : null;
  if (!post) return { notFound: true };

  const { title, excerpt, content, published } = post;
  return { props: { id, initial: { title, excerpt, content, published } } };
};

export default EditarPost;
