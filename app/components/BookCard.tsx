import Link from "next/link";
import { Book } from "../types/book";
import FavoriteButton from "./FavoriteButton";

export default function BookCard({ book }: { book: Book }) {
  // book covers can be stored in different ways, so checking
  const coverId = book.cover_i || book.covers?.[0];

  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "/images/no-cover.png";

  return (
    <div className="w-56 h-[377px] flex-shrink-0 flex flex-col bg-[#403A32] rounded-xl p-4 shadow-lg hover:bg-[#51483D] hover:scale-[1.02] transition-all duration-200">
      <Link
        href={`/book/${book.key.split("/").pop()}`}
        className="flex flex-col flex-1 min-h-0"
      >
        <div className="w-full h-48 flex-shrink-0 flex items-center justify-center mb-3">
          {/* cover */}
          <img
            src={coverUrl}
            alt={book.title}
            className="max-h-full max-w-full object-contain rounded-md"
          />
        </div>
        {/* title, author */}
        <div className="flex flex-col gap-1 min-h-0">
          <h3 className="font-bold text-[#F0EBDD] text-base leading-snug line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-[#B7C4AE] line-clamp-2">
            {book.author_name?.join(", ") ?? "Unknown author"}
          </p>
        </div>
      </Link>
      {/* favorite button */}
      <div className="mt-auto pt-3 flex justify-center">
        <FavoriteButton
          bookKey={book.key}
          bookTitle={book.title}
          bookCoverId={coverId ?? null}
          bookAuthor={book.author_name?.join(", ") ?? "Unknown author"}
        />
      </div>
    </div>
  );
}
