export const CATEGORIES = [
  "Berita",
  "Motorsport",
  "Gaya Hidup",
  "Sastra",
  "Jurnalistik"
] as const;

export type Category = (typeof CATEGORIES)[number];

export const NAV_ITEMS = ["Beranda", ...CATEGORIES] as const;

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  category: Category;
  image_url: string | null;
  author_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface PostWithCommentCount extends Post {
  comments: { count: number }[];
}

export interface Comment {
  id: string;
  post_id: string;
  name: string;
  email: string;
  content: string;
  created_at: string;
}
