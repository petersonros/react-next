import styles from "./InfoArea.module.css";

export const InfoArea = () => {
  return (
    <>
      <div className={styles.container}>
        <div className={styles.month_area}>Month Area</div>
        <div className={styles.resume_area}>Resume Area</div>
      </div>
    </>
  );
};
