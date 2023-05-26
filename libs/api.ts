import prisma from "./prisma";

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
  addUser: async (name: string, email: string) => {
    return await prisma.user.create({
      data: { name, email },
    });
  },

  getUserFromEmail: async (email: string) => {
    const user = await prisma.user.findFirst({
      where: {
        email,
        active: true,
      },
    });
    return user;
  },

  getUser: async (id: number) => {
    const user = await prisma.user.findFirst({
      where: {
        id,
        active: true,
      },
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
    });
    return updateUser;
  },
  deleteUser: async (id: number) => {
    return await prisma.user.delete({
      where: {
        id,
      },
    });
  },
};
