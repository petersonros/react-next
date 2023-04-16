import Link from "next/link";
import { navigationLinks } from "../../utils/data";
import styles from "./Navbar.module.css";
import { useRouter } from "next/router";

export const Navbar = () => {
  const router = useRouter();

  const verifyActiveLink = (loopPath: string) => {
    if (loopPath === "/" && router.pathname !== "/") {
      return null;
    }

    if (router.pathname.indexOf(loopPath) === 0) {
      return styles.linkActive;
    }
    return null;
  };

  return (
    <ul className={styles.nav_container}>
      {navigationLinks.map((link, index) => (
        <li
          key={index}
          className={
            [styles.nav_link, verifyActiveLink(link.path)].join(" ")

            // [
            //   styles.nav_link,
            //   router.pathname === link.path ? styles.linkActive : null,
            // ].join(" ")

            // router.pathname === link.path ? styles.linkActive : styles.nav_link
          }
        >
          <Link href={link.path}>{link.label}</Link>
        </li>
      ))}
    </ul>
  );
};

export default Navbar;
