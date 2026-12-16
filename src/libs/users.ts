import type { Role } from "@prisma/client";
import prisma from "./prisma";
import { hashPassword, verifyPassword } from "./password";

// Campos que podem sair do servidor (nunca inclua "password")
const publicFields = {
  id: true,
  name: true,
  email: true,
  active: true,
  role: true,
};

export const listUsers = () =>
  prisma.user.findMany({ select: publicFields, orderBy: { name: "asc" } });

export const getActiveUser = (id: number) =>
  prisma.user.findFirst({ where: { id, active: true }, select: publicFields });

export const createUser = async (data: {
  name: string;
  email: string;
  password: string;
  role: Role;
}) =>
  prisma.user.create({
    data: { ...data, password: await hashPassword(data.password) },
    select: publicFields,
  });

export const setUserActive = (id: number, active: boolean) =>
  prisma.user.update({ where: { id }, data: { active }, select: publicFields });

// Retorna o usuário somente se o e-mail e a senha conferirem
export const authenticate = async (email: string, password: string) => {
  const user = await prisma.user.findFirst({ where: { email, active: true } });
  const valid = await verifyPassword(password, user?.password);
  return user && valid ? user : null;
};
