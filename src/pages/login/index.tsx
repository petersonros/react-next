import Image from "next/image";
import Img_logo from "../../../public/mainLogo.svg";
import styles from "./Login.module.css";

const Login = () => {
  return (
    <div className={styles.loginDiv}>
      <h1 className={styles.loginTitle}>Finanças</h1>
      <Image
        className={styles.mainLogo}
        src={Img_logo}
        alt="Logo"
        width={120}
        height={120}
        priority
      />
      <h1 className={styles.loginSubTitle}>Bem vindo!</h1>
      <p className={styles.loginDescription}>Gerencie ganhos e gastos.</p>
      <button className={styles.buttonLogIn}>Entrar</button>
      <button className={styles.buttonSignUp}>Nova Conta</button>
    </div>
  );
};

export default Login;
