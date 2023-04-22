import { Layout } from "../../../components/Layout";
import styles from "./Exemplo.module.css";

const Exemplo = () => {
  return (
    <Layout>
      <div className={styles.p}>
        <h1>Página</h1>
        <p>página de Exemplo</p>
        <p>Criar um Layout exclusivo para essa página.</p>
      </div>
    </Layout>
  );
};

export default Exemplo;
