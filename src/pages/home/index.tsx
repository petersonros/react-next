import Image from "next/image";
import Img_logo from "../../../public/mainLogo.svg";
import styles from "./Home.module.css";

const Home = () => {
  return (
    <div className={styles.container}>
      <div className={styles.loginLogo}>
        <h1 className={styles.loginTitle}>Finanças</h1>
        <Image className={styles.mainLogo} src={Img_logo} alt="Logo" priority />
      </div>
      <div className={styles.login}>
        <h1 className={styles.loginSubTitle}>Bem vindo!</h1>
        <p className={styles.loginDescription}>Gerencie ganhos e despesas.</p>
        <div className={styles.button_area}>
          <button className={styles.button}>Entrar</button>
          <button className={styles.button}>Nova Conta</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
