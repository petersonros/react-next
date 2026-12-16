import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../pages/api/auth/[...nextauth]";
import api from "./api";

// Busca no banco o usuário da sessão, para que desativações e mudanças de
// role valham imediatamente. Responde 401 e retorna null se não houver.
export const requireUser = async (
  req: NextApiRequest,
  res: NextApiResponse
) => {
  const session = await getServerSession(req, res, authOptions);
  const id = Number(session?.user?.id);
  const user = id ? await api.getUser(id) : null;

  if (!user) res.status(401).json({ error: "Não autenticado." });
  return user;
};
