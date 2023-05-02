import Image from "next/image";
import styles from "./Signup.module.css";
import Img_login from "../../../public/signup.svg";
import Img_logo from "../../../public/mainLogo.svg";

const Signup = () => {
  return (
    <div className={styles.container}>
      <div className={styles.loginContainer}>
        <div className={styles.logoContainer}>
          <Image className={styles.imgLogo} src={Img_logo} alt="Login" />
          <h1 className={styles.loginTitle}>Finanças</h1>
        </div>
        <Image
            alt="Signup"
            className={styles.imgLogin}
            src={Img_login}
            priority
          />
      </div>
    </div>
  );
};

export default Signup;
