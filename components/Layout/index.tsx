import { ReactElement } from "react";
import styles from "./Layout.module.css";
import Navbar_2 from "../Navbar_2";

type Props = {
  children: ReactElement;
};

export const Layout = ({ children }: Props) => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Meu Layout</h1>
      </header>
      <Navbar_2 />
      <main>{children}</main>
      <footer className={styles.footer}>Developed by Peterson - 2023</footer>
    </div>
  );
};
