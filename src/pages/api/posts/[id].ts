import type { NextApiHandler } from "next";
import { requireApiUser } from "@/libs/auth";
import {
  deletePost,
  getManagedPost,
  parsePostInput,
  updatePost,
} from "@/libs/posts";
import { revalidatePost } from "@/libs/revalidate";

const handler: NextApiHandler = async (req, res) => {
  if (req.method !== "PUT" && req.method !== "DELETE") {
    res.setHeader("Allow", "PUT, DELETE").status(405).end();
    return;
  }

  const user = await requireApiUser(req, res);
  if (!user) return;

  // Posts de outros autores também respondem 404 para quem não é ADMIN
  const id = Number(req.query.id);
  const current = Number.isInteger(id) ? await getManagedPost(id, user) : null;
  if (!current) {
    res.status(404).json({ error: "Post não encontrado." });
    return;
  }

  if (req.method === "DELETE") {
    await deletePost(id);
    await revalidatePost(res, current.slug);
    res.json({ post: { id } });
    return;
  }

  const parsed = parsePostInput(req.body);
  if ("error" in parsed) {
    res.status(400).json({ error: parsed.error });
    return;
  }

  const post = await updatePost(id, parsed.input);
  await revalidatePost(res, post.slug);
  res.json({ post });
};

export default handler;
