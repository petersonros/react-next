import { type FormEvent, useState } from "react";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { useRouter } from "next/router";
import { Layout } from "@/components/Layout";
import { getPageUser, loginRedirect } from "@/libs/auth";
import { sendJson } from "@/libs/request";
import { listUsers } from "@/libs/users";
import admin from "@/styles/Admin.module.css";
import styles from "@/styles/Form.module.css";

type Props = {
  currentId: number;
  users: Awaited<ReturnType<typeof listUsers>>;
};

const emptyUser = { name: "", email: "", password: "", role: "USER" };

const Usuarios = ({
  currentId,
  users,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [form, setForm] = useState(emptyUser);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const save = async (url: string, method: string, body: unknown) => {
    setSaving(true);
    const failure = await sendJson(url, method, body);
    setError(failure ?? "");
    // Recarrega a lista pelo getServerSideProps
    if (!failure) await router.replace(router.asPath);
    setSaving(false);
    return !failure;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (await save("/api/users", "POST", form)) setForm(emptyUser);
  };

  return (
    <Layout title="Usuários">
      <h1>Usuários</h1>
      <p>Autores gerenciam os próprios posts. Administradores gerenciam tudo.</p>

      <ul className={admin.rows}>
        {users.map((user) => (
          <li key={user.id}>
            <div>
              <span className={admin.title}>{user.name}</span>
              <p className="meta">
                {user.email}, {user.role === "ADMIN" ? "administrador" : "autor"}
                {!user.active && ", desativado"}
              </p>
            </div>
            {user.id !== currentId && (
              <button
                type="button"
                className="button-secondary"
                disabled={saving}
                onClick={() =>
                  save(`/api/users/${user.id}`, "PATCH", { active: !user.active })
                }
              >
                {user.active ? "Desativar" : "Reativar"}
              </button>
            )}
          </li>
        ))}
      </ul>

      {error && <p role="alert">{error}</p>}

      <h2>Novo usuário</h2>
      <form className={`${styles.form} ${styles.narrow}`} onSubmit={handleSubmit}>
        <label>
          Nome
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </label>
        <label>
          E-mail
          <input
            type="email"
            autoComplete="off"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </label>
        <label>
          Senha (mínimo 8 caracteres)
          <input
            type="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </label>
        <label>
          Perfil
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="USER">Autor</option>
            <option value="ADMIN">Administrador</option>
          </select>
        </label>
        <div className={styles.actions}>
          <button type="submit" className="button" disabled={saving}>
            Criar usuário
          </button>
        </div>
      </form>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps<Props> = async (context) => {
  const user = await getPageUser(context);
  if (!user) return loginRedirect(context);
  if (user.role !== "ADMIN") return { notFound: true };

  return { props: { currentId: user.id, users: await listUsers() } };
};

export default Usuarios;
