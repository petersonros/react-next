import Image from "next/image";
import styles from "./Signup.module.css";
import ImgArea from "../../../components/ImgArea";
import Img_logo from "../../../public/mainLogo.svg";
import { MyButton } from "../../../components/MyButton";

const Signup = () => {
  return (
    <div className={styles.container}>
      <div className={styles.loginContainer}>
        <div className={styles.logoContainer}>
          <Image className={styles.imgLogo} src={Img_logo} alt="Login" />
          <h1 className={styles.loginTitle}>Finanças</h1>
        </div>
        <ImgArea/>
      </div>
      <MyButton label={"Sing Up"} onClick={function (): void {
        throw new Error("Function not implemented.");
      } }/>
    </div>
  );
};

export default Signup;
