import type { NextApiHandler } from "next";
import { requireApiAdmin } from "@/libs/auth";
import { createUser } from "@/libs/users";

const handler: NextApiHandler = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST").status(405).end();
    return;
  }
  if (!(await requireApiAdmin(req, res))) return;

  const { name, email, password, role } = req.body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    !name.trim() ||
    !email.includes("@")
  ) {
    res.status(400).json({ error: "Preencha nome, e-mail e senha." });
    return;
  }
  if (password.length < 8 || password.length > 128) {
    res
      .status(400)
      .json({ error: "A senha deve ter de 8 a 128 caracteres." });
    return;
  }

  try {
    const user = await createUser({
      name: name.trim(),
      email: email.trim(),
      password,
      role: role === "ADMIN" ? "ADMIN" : "USER",
    });
    res.status(201).json({ user });
  } catch (error) {
    // P2002: violação de campo único no Prisma
    if ((error as { code?: string }).code !== "P2002") throw error;
    res.status(409).json({ error: "E-mail já cadastrado." });
  }
};

export default handler;
