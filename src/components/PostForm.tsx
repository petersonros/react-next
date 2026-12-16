import { type FormEvent, useState } from "react";
import { useRouter } from "next/router";
import type { PostInput } from "@/types/Post";
import { sendJson } from "@/libs/request";
import { Markdown } from "./Markdown";
import styles from "@/styles/Form.module.css";

type Props = {
  id?: number;
  initial?: PostInput;
};

const emptyPost: PostInput = {
  title: "",
  excerpt: "",
  content: "",
  published: false,
};

export const PostForm = ({ id, initial = emptyPost }: Props) => {
  const router = useRouter();
  const [post, setPost] = useState(initial);
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const change = (fields: Partial<PostInput>) =>
    setPost((current) => ({ ...current, ...fields }));

  const run = async (method: string, body?: PostInput) => {
    setSaving(true);
    const failure = await sendJson(
      id ? `/api/posts/${id}` : "/api/posts",
      method,
      body
    );
    if (failure) {
      setError(failure);
      setSaving(false);
      return;
    }
    router.push("/admin");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    run(id ? "PUT" : "POST", post);
  };

  const handleDelete = () => {
    if (window.confirm("Excluir este post? Não dá para desfazer.")) {
      run("DELETE");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label>
        Título
        <input
          value={post.title}
          onChange={(e) => change({ title: e.target.value })}
          maxLength={150}
          required
        />
      </label>
      <label>
        Resumo
        <textarea
          value={post.excerpt}
          onChange={(e) => change({ excerpt: e.target.value })}
          maxLength={300}
          rows={2}
          required
        />
      </label>

      <div className={styles.field}>
        <div className={styles.fieldHeader}>
          <label htmlFor="content">Conteúdo em Markdown</label>
          <button
            type="button"
            className="button-secondary"
            onClick={() => setPreview(!preview)}
          >
            {preview ? "Voltar a editar" : "Pré-visualizar"}
          </button>
        </div>
        {preview ? (
          <div className={styles.preview}>
            <Markdown>{post.content || "Nada escrito ainda."}</Markdown>
          </div>
        ) : (
          <textarea
            id="content"
            className={styles.content}
            value={post.content}
            onChange={(e) => change({ content: e.target.value })}
            rows={18}
            required
          />
        )}
      </div>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={post.published}
          onChange={(e) => change({ published: e.target.checked })}
        />
        Publicado
      </label>

      {error && <p role="alert">{error}</p>}

      <div className={styles.actions}>
        <button type="submit" className="button" disabled={saving}>
          {post.published ? "Salvar e publicar" : "Salvar rascunho"}
        </button>
        {id && (
          <button
            type="button"
            className="button-danger"
            onClick={handleDelete}
            disabled={saving}
          >
            Excluir
          </button>
        )}
      </div>
    </form>
  );
};
