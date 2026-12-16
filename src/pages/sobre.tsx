import { Layout } from "@/components/Layout";

const Sobre = () => (
  <Layout title="Sobre" description="Sobre este blog e como ele foi feito.">
    <h1>Sobre</h1>
    <p>
      Este blog é um projeto de portfólio do Peterson. Ele começou como um
      repositório de estudos de Next.js e virou uma aplicação completa, com
      banco de dados, autenticação e área de escrita.
    </p>
    <h2>Como foi feito</h2>
    <ul>
      <li>Next.js com Pages Router, React e TypeScript</li>
      <li>MySQL, acessado pelo Prisma</li>
      <li>Login com NextAuth e senhas protegidas com scrypt</li>
      <li>Posts em Markdown, servidos como páginas estáticas</li>
    </ul>
    <p>
      Mais projetos em{" "}
      <a href="https://github.com/petersonros">github.com/petersonros</a>.
    </p>
  </Layout>
);

export default Sobre;
