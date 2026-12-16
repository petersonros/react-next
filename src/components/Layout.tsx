import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { signOut, useSession } from "next-auth/react";
import styles from "@/styles/Layout.module.css";

const SITE_NAME = "Blog do Peterson";

type Props = {
  children: ReactNode;
  title?: string;
  description?: string;
};

export const Layout = ({
  children,
  title,
  description = "Posts sobre desenvolvimento web com Next.js e TypeScript.",
}: Props) => {
  const { pathname } = useRouter();
  const { status } = useSession();
  const loggedIn = status === "authenticated";
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

  const links = [
    { href: "/", label: "Posts", active: pathname === "/" },
    { href: "/sobre", label: "Sobre", active: pathname === "/sobre" },
    loggedIn
      ? { href: "/admin", label: "Painel", active: pathname.startsWith("/admin") }
      : { href: "/login", label: "Entrar", active: pathname === "/login" },
  ];

  return (
    <div className={styles.page}>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
      </Head>

      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          {SITE_NAME}
        </Link>
        <nav className={styles.nav} aria-label="Principal">
          {links.map(({ href, label, active }) => (
            <Link key={href} href={href} aria-current={active ? "page" : undefined}>
              {label}
            </Link>
          ))}
          {loggedIn && (
            <button type="button" onClick={() => signOut({ callbackUrl: "/" })}>
              Sair
            </button>
          )}
        </nav>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        Feito por Peterson com Next.js e Prisma.{" "}
        <a href="https://github.com/petersonros">GitHub</a>
      </footer>
    </div>
  );
};
