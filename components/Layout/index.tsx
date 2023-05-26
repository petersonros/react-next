import { ReactElement } from "react";
import styles from "./Layout.module.css";
import Navbar from "../Navbar";

type Props = {
  children: ReactElement;
};

export const Layout = ({ children }: Props) => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Meu Layout</h1>
      </header>
      <Navbar />
      <main>{children}</main>
      <footer className={styles.footer}>Developed by Peterson - 2023</footer>
    </div>
  );
};
