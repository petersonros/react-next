import React from "react";
import Image from "next/image";
import styles from "./ImgArea.module.css";

const ImgArea = () => {
  return (
    <div className={styles.ImgArea}>
      <Image src="/path/to/image" alt="" width={40} height={40} />
    </div>
  );
};

export default ImgArea;
