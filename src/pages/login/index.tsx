import Head from "next/head";
import { Layout } from "../../components/Layout";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const [hasError, setHasError] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async () => {
    if (!email || !password) {
      setErrorText("Preenca os campos,");
      return;
    }
    // setHasError(false);
    setErrorText("");
    setLoading(true);
    const request = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });
    setLoading(false);

    if (request && request.ok) {
      // Só redireciona para endereços da própria aplicação
      const callbackUrl = router.query.callbackUrl;
      const base = window.location.origin;
      if (typeof callbackUrl === "string" && URL.canParse(callbackUrl, base)) {
        const url = new URL(callbackUrl, base);
        if (url.origin === base) router.push(url.href);
      }
    } else {
      // setHasError(true);
      setErrorText("Acesso negado");
    }
  };

  return (
    <Layout>
      <div>
        <Head>
          <title>Login</title>
        </Head>
        <h1>Login</h1>
        <input
          type="email"
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
        />
        <input
          type="password"
          placeholder="Digite sua senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
        />
        <button onClick={handleSubmit} disabled={loading}>
          Entrar
        </button>
        {/* {hasError && "Acesso negado!"} */}
        {errorText}
        {loading && "Carregando..."}
      </div>
    </Layout>
  );
};

export default Login;
