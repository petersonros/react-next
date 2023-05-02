import Image from "next/image";
import Img_login from "../../public/signup.svg";
import styles from "./ImgArea.module.css";

const ImgArea = () => {
  return (
    <div className="img-area">
      <Image
        alt="Signup"
        className={styles.imgLogin}
        src={Img_login}
        priority
      />
    </div>
  );
};

export default ImgArea;
