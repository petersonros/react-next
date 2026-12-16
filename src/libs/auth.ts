import type {
  GetServerSidePropsContext,
  NextApiRequest,
  NextApiResponse,
} from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../pages/api/auth/[...nextauth]";
import { getActiveUser } from "./users";

// Busca no banco o usuário da sessão, para que desativações e mudanças de
// role valham imediatamente.
const getSessionUser = async (
  req: GetServerSidePropsContext["req"] | NextApiRequest,
  res: GetServerSidePropsContext["res"] | NextApiResponse
) => {
  const session = await getServerSession(
    req as NextApiRequest,
    res as NextApiResponse,
    authOptions
  );
  const id = Number(session?.user?.id);
  return id ? getActiveUser(id) : null;
};

// Rotas de API: responde 401 e retorna null se não houver sessão
export const requireApiUser = async (
  req: NextApiRequest,
  res: NextApiResponse
) => {
  const user = await getSessionUser(req, res);
  if (!user) res.status(401).json({ error: "Não autenticado." });
  return user;
};

export const requireApiAdmin = async (
  req: NextApiRequest,
  res: NextApiResponse
) => {
  const user = await requireApiUser(req, res);
  if (user && user.role !== "ADMIN") {
    res.status(403).json({ error: "Sem permissão." });
    return null;
  }
  return user;
};

// Páginas: use com loginRedirect quando retornar null
export const getPageUser = ({ req, res }: GetServerSidePropsContext) =>
  getSessionUser(req, res);

export const loginRedirect = ({ resolvedUrl }: GetServerSidePropsContext) => ({
  redirect: {
    destination: `/login?callbackUrl=${encodeURIComponent(resolvedUrl)}`,
    permanent: false,
  },
});
