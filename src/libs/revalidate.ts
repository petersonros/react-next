import type { NextApiResponse } from "next";

// Atualiza a página estática do post. Se falhar, a alteração já está salva e
// a página se renova sozinha pelo `revalidate` do getStaticProps.
export const revalidatePost = (res: NextApiResponse, slug: string) =>
  res
    .revalidate(`/posts/${slug}`)
    .catch((error) => console.error("Falha ao revalidar o post:", error));
