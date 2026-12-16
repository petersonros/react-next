import { User } from "./User";

// O NextAuth trabalha com id em string
export type AuthUser = Omit<User, "id"> & {
  id: string;
  role: string;
};
