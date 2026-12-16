import Head from "next/head";
import { Layout } from "../../components/Layout";
import styles from "../../styles/Usuarios.module.css";
import api from "../../libs/api";
import { User } from "../../types/User";
import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { GetServerSideProps } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]";

type Props = {
  users: User[];
};

const Usuarios = ({ users }: Props) => {
  const [loading, setLoading] = useState(false);
  const [pageCount, setPageCount] = useState(1);
  const [userList, setUserList] = useState<User[]>(users);
  const [hasMoreItems, setHasMoreItems] = useState(true);

  const handleLoadMore = async () => {
    if (!loading) {
      setLoading(true);

      const json = await axios.get(`/api/users?page=${pageCount + 1}`);

      if (json.data.status) {
        setUserList([...userList, ...json.data.users]);
      }
      setLoading(false);
      setPageCount(pageCount + 1);
      setHasMoreItems(json.data.users.length > 0);
    }
  };

  return (
    <Layout>
      <div>
        <Head>
          <title>Usuários</title>
        </Head>

        <h1>Usuários</h1>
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

  if (!session) return { redirect: { destination: "/", permanent: false } };
  const users = await api.getAllUsers(0);

  return {
    props: {
      users,
    },
  };
};

export default Usuarios;
