import { Layout } from "../components/Layout";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  if(session) {
    console.log('user', session.user)
  }

  return (
    <Layout>
      <>
        <h1>Home Page</h1>
        <p>um texto qualquer</p>
        {!session && <button onClick={() => signIn()}>Fazer Login testando Git - GitHub</button>}
        {session && (
          <>
            Olá {session.user?.name}.
            <button onClick={() => signOut()}>Sair</button>
          </>
        )}
      </>
    </Layout>
  );
}
