import styles from "./Signup.module.css";
import ImgArea from "../../../components/ImgArea";
import { MyButton } from "../../../components/MyButton";
import LogoTitle from "../../../components/LogoTitle";

const Signup = () => {
  return (
    <div className={styles.container}>
      <div className={styles.logoContainer}>
        <LogoTitle />
        <ImgArea />
      </div>
      <div className={styles.inputArea}>
        <MyButton
          label={"Sing Up"}
          onClick={function (): void {
            throw new Error("Function not implemented.");
          }}
        />
      </div>
    </div>
  );
};

export default Signup;
