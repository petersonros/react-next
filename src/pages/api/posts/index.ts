import type { NextApiHandler } from "next";
import { requireApiUser } from "@/libs/auth";
import { createPost, parsePostInput } from "@/libs/posts";
import { revalidatePost } from "@/libs/revalidate";

const handler: NextApiHandler = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST").status(405).end();
    return;
  }

  const user = await requireApiUser(req, res);
  if (!user) return;

  const parsed = parsePostInput(req.body);
  if ("error" in parsed) {
    res.status(400).json({ error: parsed.error });
    return;
  }

  const post = await createPost(parsed.input, user.id);
  await revalidatePost(res, post.slug);
  res.status(201).json({ post });
};

export default handler;
