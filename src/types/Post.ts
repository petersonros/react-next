export type PostInput = {
  title: string;
  excerpt: string;
  content: string;
  published: boolean;
};

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string | null;
};
