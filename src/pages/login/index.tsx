import Image from "next/image";
import Img_login from "../../../public/login.svg";
import Img_logo from "../../../public/mainLogo.svg";
import styles from "./login.module.css";

const Login = () => {
  return (
    <div className={styles.container}>
      <div className={styles.loginContainer}>
        <div className={styles.logoContainer}>
          <Image className={styles.imgLogo} src={Img_logo} alt="Logo" />
          <h1 className={styles.loginTitle}>Finanças</h1>
        </div>
        <Image
          alt="Login"
          className={styles.imgLogin}
          src={Img_login}
          priority
        />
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

export default Login;
