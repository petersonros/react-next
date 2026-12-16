import prisma from "./prisma";
import { hashPassword, verifyPassword } from "./password";

// Campos que podem sair da API (nunca inclua "password")
const publicFields = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
  active: true,
  role: true,
};

// eslint-disable-next-line import/no-anonymous-default-export
export default {
  getAllUsers: async (page: number) => {
    // items per page
    let take = 5;

    // offset of items
    let skip = 0;
    if (page) {
      skip = (page - 1) * take;
    }

    const users = await prisma.user.findMany({
      skip,
      take,
      where: {
        active: true,
        // AND: [{ name: "Sango" }, { email: "miroku@email.com" }],
        // OR: [
        //   { name: "Miroku" },
        //   { email: "sango@email.com" },
        //   { name: { startsWith: "Kagome" } },
        //   {id: 7}
        // ],
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
      orderBy: {
        createdAt: "desc",
        // id: "desc",
      },
    });
    return users;
  },
  addUser: async (name: string, email: string, password: string) => {
    return await prisma.user.create({
      data: { name, email, password: await hashPassword(password) },
      select: publicFields,
    });
  },

  // Retorna o usuário somente se o e-mail e a senha conferirem
  authenticate: async (email: string, password: string) => {
    const user = await prisma.user.findFirst({
      where: {
        email,
        active: true,
      },
    });
    const valid = await verifyPassword(password, user?.password);
    return user && valid ? user : null;
  },

  getUser: async (id: number) => {
    const user = await prisma.user.findFirst({
      where: {
        id,
        active: true,
      },
      select: publicFields,
    });
    return user;
  },

  updateUser: async (id: number, name?: string, active?: string) => {
    let data: {
      name?: string;
      active?: boolean;
    } = {};

    if (name) {
      data.name = name;
    }
    if (active) {
      switch (active) {
        case "1":
        case "true":
          data.active = true;
          break;
        case "0":
        case "false":
          data.active = false;
          break;
      }
    }

    const updateUser = await prisma.user.update({
      where: {
        id,
      },
      data,
      select: publicFields,
    });
    return updateUser;
  },
  deleteUser: async (id: number) => {
    return await prisma.user.delete({
      where: {
        id,
      },
      select: publicFields,
    });
  },
};
