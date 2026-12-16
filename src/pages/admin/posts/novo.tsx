import type { GetServerSideProps } from "next";
import { Layout } from "@/components/Layout";
import { PostForm } from "@/components/PostForm";
import { getPageUser, loginRedirect } from "@/libs/auth";

const NovoPost = () => (
  <Layout title="Novo post">
    <h1>Novo post</h1>
    <PostForm />
  </Layout>
);

export const getServerSideProps: GetServerSideProps = async (context) =>
  (await getPageUser(context)) ? { props: {} } : loginRedirect(context);

export default NovoPost;
