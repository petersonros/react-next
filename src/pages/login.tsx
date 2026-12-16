import { type FormEvent, useState } from "react";
import { useRouter } from "next/router";
import { signIn } from "next-auth/react";
import { Layout } from "@/components/Layout";
import styles from "@/styles/Form.module.css";

// Só aceita endereços da própria aplicação
const safeDestination = (callbackUrl: unknown) => {
  const base = window.location.origin;
  if (typeof callbackUrl === "string" && URL.canParse(callbackUrl, base)) {
    const url = new URL(callbackUrl, base);
    if (url.origin === base) return url.href;
  }
  return "/admin";
};

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (result?.ok) {
      router.push(safeDestination(router.query.callbackUrl));
      return;
    }
    setError("E-mail ou senha incorretos.");
    setLoading(false);
  };

  return (
    <Layout title="Entrar">
      <h1>Entrar</h1>
      <p>Área para quem escreve no blog.</p>
      <form className={`${styles.form} ${styles.narrow}`} onSubmit={handleSubmit}>
        <label>
          E-mail
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Senha
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <div className={styles.actions}>
          <button type="submit" className="button" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </div>
      </form>
    </Layout>
  );
};

export default Login;
