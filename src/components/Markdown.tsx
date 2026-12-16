import ReactMarkdown from "react-markdown";
import styles from "@/styles/Markdown.module.css";

// O react-markdown não renderiza HTML do texto, o que evita XSS nos posts
export const Markdown = ({ children }: { children: string }) => (
  <div className={styles.markdown}>
    <ReactMarkdown>{children}</ReactMarkdown>
  </div>
);
