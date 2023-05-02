import Image from "next/image";
import Img_login from "../../../public/login.svg";
import Img_logo from "../../../public/mainLogo.svg";
import styles from "./Login.module.css";
import { MyButton } from "../../../components/MyButton";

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
      <form className={styles.formArea}>
        <label className={styles.label} htmlFor="email">
          Seu e-mail:
        </label>
        <input
          className={styles.input}
          type="email"
          id="email"
          name="email"
          required
        />
        <span className={styles.alert}>E-mail não encontrado.</span>
        <label className={styles.label} htmlFor="password">
          Sua senha:
        </label>
        <input
          className={styles.input}
          type="password"
          id="password"
          name="password"
          required
        />
        <span className={styles.alert}>Senha não encontrada.</span>
        <MyButton label={"Login"} onClick={function (): void {
          throw new Error("Function not implemented.");
        } }/>
      </form>
    </div>
  );
};

export default Login;
