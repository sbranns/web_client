export type Review = {
  _id: string;
  user_id: string;
  username: string;
  book_key: string;
  book_title: string;
  book_cover_id: number | null;
  book_cover_url?: string;
  book_author: string;
  bookType?: "open-library" | "community";
  rating: number;
  review: string;
  date_posted: string;
};
