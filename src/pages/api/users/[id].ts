import { NextApiHandler } from "next";
import api from "../../../libs/api";
import { requireUser } from "../../../libs/auth";

// Reading user info
const handlerGet = async (id: number, res: Parameters<NextApiHandler>[1]) => {
  const user = await api.getUser(id);

  if (user) {
    res.json({ status: true, user });
    return;
  }

  res.json({ error: "Usuário não encontrado." });
};

const handlerPut = async (
  id: number,
  body: { name?: string; active?: string },
  res: Parameters<NextApiHandler>[1]
) => {
  const { name, active } = body;

  const user = await api.updateUser(id, name, active).catch(() => null);

  if (user) {
    res.json({ status: true, user });
    return;
  }

  res.json({ error: "não é possível alterar" });
};

const handlerDelete = async (
  id: number,
  res: Parameters<NextApiHandler>[1]
) => {
  const user = await api.deleteUser(id).catch(() => null);

  if (user) {
    res.json({ status: true });
    return;
  }

  res.json({ error: "Usuário não encontrado." });
};

const handler: NextApiHandler = async (req, res) => {
  const loggedUser = await requireUser(req, res);
  if (!loggedUser) return;

  const id = Number(req.query.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: "Id inválido." });
    return;
  }

  if (req.method === "GET") {
    await handlerGet(id, res);
    return;
  }

  // Alterar e remover: somente o próprio usuário ou um ADMIN
  if (loggedUser.id !== id && loggedUser.role !== "ADMIN") {
    res.status(403).json({ error: "Sem permissão." });
    return;
  }

  switch (req.method) {
    case "PUT":
      await handlerPut(id, req.body ?? {}, res);
      break;
    case "DELETE":
      await handlerDelete(id, res);
      break;
    default:
      res.status(405).end();
  }
};

export default handler;
