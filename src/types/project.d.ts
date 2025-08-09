export type Project = {
  slug: string;
  title: string;
  summary: string;
  description?: string;
  stack: string[];
  repo: string;
  demo?: string;
  image?: string; // /images/...
};
