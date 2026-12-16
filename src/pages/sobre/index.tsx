import Link from "next/link";
import Head from "next/head";
import { useState } from "react";
import { MyButton } from "../../components/MyButton";
import styles from "./Sobre.module.css";
import { Layout } from "../../components/Layout";

type Props = {
  nome: string;
};

const Sobre = ({ nome }: Props) => {
  const [contador, setContador] = useState(0);

  const handleSubtrairBtn = () => {
    if (contador > 0) {
      setContador(contador - 1);
    }
  };

  const handleSomarBtn = () => {
    if (contador < 10) {
      setContador(contador + 1);
    }
  };

  return (
    <Layout>
      <div className={styles.sobreDiv}>
        <Head>
          <title>About</title>
        </Head>
        <h1 className={styles.sobreTitle}>Página Sobre ({contador})</h1>

        <p>Meu nome é {nome}</p>

        <MyButton label="Subtrair" onClick={handleSubtrairBtn} />

        <ul style={{ color: "#F00", backgroundColor: "#0F0" }}>
          <li>
            <Link href="/sobre/peterson">Peterson</Link>
          </li>
          <li>
            <Link href="/sobre/luke">Luke</Link>
          </li>
        </ul>

        <button className="btn btn-primary" onClick={handleSomarBtn}>
          Aumentar
        </button>
      </div>
    </Layout>
  );
};

// export const getStaticProps = () => {
//   return {
//     props: {
//       nome: process.env.Nome,
//     },
//   };
// };

export default Sobre;
