"use client";

import { Favorite } from "../types/favorites";
import FavoriteButton from "./FavoriteButton";
import Link from "next/link";

export default function FavoriteCard({ favorite }: { favorite: Favorite }) {
  // determine if community or regular book to handle link and book cover
  const isCommunityBook = favorite.bookType === "community";

  const bookId = isCommunityBook
    ? favorite.bookKey
    : favorite.bookKey.split("/").pop();

  const bookUrl = isCommunityBook
    ? `/community-book/${bookId}`
    : `/book/${bookId}`;

  const coverUrl = isCommunityBook
    ? favorite.bookCoverUrl || "/images/no-cover.png"
    : favorite.bookCoverId
      ? `https://covers.openlibrary.org/b/id/${favorite.bookCoverId}-M.jpg`
      : "/images/no-cover.png";

  return (
    <div className="w-56 h-[380px] flex-shrink-0 flex flex-col bg-[#403A32] rounded-xl p-4 shadow-lg hover:bg-[#51483D] hover:scale-[1.02] transition-all duration-200">
      <Link href={bookUrl} className="flex flex-col flex-1 min-h-0">
        <div className="w-full h-48 flex-shrink-0 flex items-center justify-center mb-3">
          {/* cover */}
          <img
            src={coverUrl}
            alt={favorite.bookTitle}
            className="max-h-full max-w-full object-contain rounded-md"
          />
        </div>

        {/* title, author, date */}
        <div className="flex flex-col gap-1 min-h-0">
          <h2
            className="text-base font-bold text-[#F0EBDD] leading-snug line-clamp-2"
            title={favorite.bookTitle}
          >
            {favorite.bookTitle}
          </h2>

          <p
            className="text-sm text-[#B7C4AE] line-clamp-2"
            title={favorite.bookAuthor || "Unknown author"}
          >
            By {favorite.bookAuthor || "Unknown author"}
          </p>

          <p className="text-xs text-[#B7C4AE] mt-2">
            Added: {favorite.dateAdded}
          </p>
        </div>
      </Link>
      
      {/* favorite button */}
      <div className="mt-auto pt-3 flex justify-center">
        <FavoriteButton
          bookKey={favorite.bookKey}
          bookTitle={favorite.bookTitle}
          bookCoverId={favorite.bookCoverId}
          bookCoverUrl={favorite.bookCoverUrl || ""}
          bookAuthor={favorite.bookAuthor}
          bookType={favorite.bookType || "open-library"}
        />
      </div>
    </div>
  );
}
