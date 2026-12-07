export type Favorite = {
  _id: string;
  userId: string;
  bookKey: string;
  bookTitle: string;
  bookCoverId: number | null;
  bookCoverUrl?: string;
  bookAuthor: string;
  bookType: "open-library" | "community";
  dateAdded: string;
};
