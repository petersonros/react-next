import Head from "next/head";
import styles from "../../styles/UsuariosNovo.module.css";
import { Layout } from "../../../components/Layout";
import { useState } from "react";
import { useRouter } from "next/router";

const UsuariosNovo = () => {
  const router = useRouter();

  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [error, setError] = useState("");

  const handleSaveForm = async () => {
    if (nameInput && emailInput) {
      const req = await fetch(`/api/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameInput,
          email: emailInput,
        }),
      });
      const json = await req.json();
      if (json.status) {
        router.push("/usuarios");
      } else {
        setError(json.error);
      }
    }
  };
  return (
    <Layout>
      <div>
        <Head>
          <title>Usuários = Novo</title>
        </Head>
        <h1>Página de Usuários = Novo</h1>
        <input
          className={styles.input}
          type="name"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          placeholder="Digite seu nome"
        />
        <input
          className={styles.input}
          type="email"
          value={emailInput}
          onChange={(e) => setEmailInput(e.target.value)}
          placeholder="Digite seu e-mail"
        />
        {error && <p className={styles.error}>{error}</p>}
        <button onClick={handleSaveForm}>Cadastrar</button>
      </div>
    </Layout>
  );
};

export default UsuariosNovo;
