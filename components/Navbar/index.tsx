import Link from "next/link";
import { navigationLinks } from "../../utils/data";
import styles from "./Navbar.module.css";

export const Navbar_ex = () => {
  return (
    <ul className={styles.nav_container}>
      {navigationLinks.map((link, index) => (
        <li key={index} className={styles.nav_link}>
          <Link href={link.path}>{link.label}</Link>
        </li>
      ))}
    </ul>
  );
};

export default Navbar_ex;
