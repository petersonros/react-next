import Image from "next/image";
import logo from "../../../public/mainLogo.svg";
import styles from "./LogoTitle.module.css";

const LogoTitle = () => {
  return (
    <div className={styles.container}>
      <Image className={styles.logo} src={logo} alt="Login" />
      <h1 className={styles.title}>Finanças</h1>
    </div>
  );
};

export default LogoTitle;
