// O NextAuth trabalha com id em string
export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: string;
};
