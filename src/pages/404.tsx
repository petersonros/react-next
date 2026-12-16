import Link from "next/link";
import { Layout } from "@/components/Layout";

const NotFound = () => (
  <Layout title="Página não encontrada">
    <h1>Página não encontrada</h1>
    <p>O endereço pode ter mudado ou o post saiu do ar.</p>
    <p>
      <Link href="/">Ver todos os posts</Link>
    </p>
  </Layout>
);

export default NotFound;
