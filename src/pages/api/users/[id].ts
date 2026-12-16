import type { NextApiHandler } from "next";
import { requireApiAdmin } from "@/libs/auth";
import { setUserActive } from "@/libs/users";

const handler: NextApiHandler = async (req, res) => {
  if (req.method !== "PATCH") {
    res.setHeader("Allow", "PATCH").status(405).end();
    return;
  }
  const admin = await requireApiAdmin(req, res);
  if (!admin) return;

  const id = Number(req.query.id);
  const active = req.body?.active;
  if (!Number.isInteger(id) || typeof active !== "boolean") {
    res.status(400).json({ error: "Dados inválidos." });
    return;
  }
  // Garante que sempre reste um ADMIN ativo
  if (id === admin.id) {
    res.status(400).json({ error: "Você não pode desativar a si mesmo." });
    return;
  }

  const user = await setUserActive(id, active).catch(() => null);
  if (!user) {
    res.status(404).json({ error: "Usuário não encontrado." });
    return;
  }
  res.json({ user });
};

export default handler;
