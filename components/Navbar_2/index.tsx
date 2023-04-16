import Link from "next/link";
import { navigationLinks } from "../../utils/data_2";
import styles from "./Navbar_2.module.css";
import { useRouter } from "next/router";

export const Navbar_2 = () => {
  const router = useRouter();

  return (
    <ul className={styles.nav_container}>
      {navigationLinks.map((link, index) => (
        <li
          key={index}
          className={[
            styles.nav_link,
            link.path.includes(router.pathname) ? styles.linkActive : null,
          ].join(" ")}
        >
          <Link href={link.path[0]}>{link.label}</Link>
        </li>
      ))}
    </ul>
  );
};

export default Navbar_2;
