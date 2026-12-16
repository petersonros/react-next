import { NextApiHandler } from "next";
import api from "../../../libs/api";
import { requireUser } from "../../../libs/auth";

// Getting all users
const handlerGet: NextApiHandler = async (req, res) => {
  if (!(await requireUser(req, res))) return;

  const { page } = req.query;
  const users = await api.getAllUsers(parseInt(page as string));
  res.json({ status: true, users });
};

// Inserting new user (cadastro aberto; o role é sempre USER)
const handlerPost: NextApiHandler = async (req, res) => {
  const { name, email, password } = req.body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    !name ||
    !email
  ) {
    res.json({ error: "Preencha nome, e-mail e senha." });
    return;
  }
  if (password.length < 8 || password.length > 128) {
    res.json({ error: "A senha deve ter de 8 a 128 caracteres." });
    return;
  }

  const newUser = await api.addUser(name, email, password).catch(() => null);
  if (newUser) {
    res.status(201).json({ status: true, user: newUser });
    return;
  }
  res.json({ error: "Email já cadastrado." });
};

const handler: NextApiHandler = async (req, res) => {
  switch (req.method) {
    case "GET":
      await handlerGet(req, res);
      break;
    case "POST":
      await handlerPost(req, res);
      break;
    default:
      res.status(405).end();
  }
};

export default handler;
