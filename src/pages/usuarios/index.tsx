import Head from "next/head";
import { Layout } from "../../../components/Layout";
import styles from "../../styles/Usuarios.module.css";
import api from "../../../libs/api";
import { User } from "../../types/User";
import { useState } from "react";
import Link from "next/link";
import { GetServerSideProps } from "next";
import { authOptions } from "../api/auth/[...nextauth]";
import { getServerSession } from "next-auth/next";
import { AuthUser } from "@/types/AuthUser";

type Props = {
  loggedUser: AuthUser;
  users: User[];
};

const Usuarios = ({ users, loggedUser }: Props) => {
  const [loading, setLoading] = useState(false);
  const [pageCount, setPageCount] = useState(1);
  const [userList, setUserList] = useState<User[]>(users);
  const [hasMoreItems, setHasMoreItems] = useState(true);

  const handleLoadMore = async () => {
    if (!loading) {
      setLoading(true);
      const req = await fetch(`/api/users?page=${pageCount + 1}`);
      const json = await req.json();
      if (json.status) {
        setUserList([...userList, ...json.users]);
      }
      setLoading(false);
      setPageCount(pageCount + 1);
      setHasMoreItems(json.users.length > 0);
    }
  };

  return (
    <Layout>
      <div>
        <Head>
          <title>Usuários</title>
        </Head>
        <h1>Usuários</h1>

        <div>
          Olá {loggedUser.name}!<br></br>Email: {loggedUser.email}
        </div>

        <Link href={`/usuarios/novo`}>Novo Usuário</Link>
        <>
          <table>
            <thead>
              <tr className={styles.tableHead}>
                <th className={styles.lineTable}>Name</th>
                <th className={styles.lineTable}>e-mail</th>
              </tr>
            </thead>
          </table>
          {users &&
            userList.map((item, index) => (
              <table key={index}>
                <tbody>
                  <tr className={styles.tableBody}>
                    <td className={styles.lineTable}>{item.name}</td>
                    <td className={styles.lineTable}>{item.email} </td>
                  </tr>
                </tbody>
              </table>
            ))}
        </>
        {hasMoreItems && (
          <button onClick={handleLoadMore} disabled={loading}>
            Carregar mais
          </button>
        )}
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  // DRY = Don't Repeat Yourself
  const session = await getServerSession(context.req, context.res, authOptions);

  if (!session) return { redirect: { destination: "/", permanent: true } };
  const users = await api.getAllUsers(0);

  return {
    props: {
      loggedUser: session.user,
      users,
    },
  };
};

export default Usuarios;
