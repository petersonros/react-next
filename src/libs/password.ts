import { randomBytes, scrypt, timingSafeEqual } from "crypto";

const KEY_LENGTH = 64;

const derive = (password: string, salt: string) =>
  new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, KEY_LENGTH, (error, key) =>
      error ? reject(error) : resolve(key)
    );
  });

// Formato salvo no banco: "salt:hash"
export const hashPassword = async (password: string) => {
  const salt = randomBytes(16).toString("hex");
  const key = await derive(password, salt);
  return `${salt}:${key.toString("hex")}`;
};

export const verifyPassword = async (
  password: string,
  stored?: string | null
) => {
  const [salt, hash] = (stored ?? "").split(":");
  // Calcula o hash mesmo sem usuário, para o tempo de resposta não revelar
  // quais e-mails estão cadastrados
  const key = await derive(password, salt || "no-user");
  if (!salt || !hash) return false;

  const expected = Buffer.from(hash, "hex");
  return expected.length === key.length && timingSafeEqual(key, expected);
};
