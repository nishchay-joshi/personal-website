export type BlogMeta = {
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  tech: string[];
  github?: string;
  draft: boolean;
};
