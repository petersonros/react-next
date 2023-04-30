import Image from "next/image";
import Img_logo from "../../../public/mainLogo.svg";
import styles from "./Login.module.css";

const Login = () => {
  return (
    <div className={styles.container}>
      <div className={styles.loginLogo}>
        <h1 className={styles.loginTitle}>Finanças</h1>
        <Image
          className={styles.mainLogo}
          src={Img_logo}
          alt="Logo"
          priority
        />
      </div>
      <div className={styles.login}>
        <h1 className={styles.loginSubTitle}>Bem vindo!</h1>
        <p className={styles.loginDescription}>Gerencie ganhos e despesas.</p>
        <button className={styles.buttonLogIn}>Entrar</button>
        <button className={styles.buttonSignUp}>Nova Conta</button>
      </div>
    </div>
  );
};

export default Login;
