"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CommunityBook } from "../types/communityBooks";
import { User } from "../types/user";
import * as client from "../../lib/client";
import FavoriteButton from "./FavoriteButton";

export default function CommunityBookCard({ book }: { book: CommunityBook }) {
  const coverUrl = book.coverImage || "/images/no-cover.png";
  const [author, setAuthor] = useState<User | null>(null);

  useEffect(() => {
    async function fetchAuthor() {
      try {
        // gets book same way we get user cuz every community book author is a user
        const data = await client.findUserById(book.authorId);
        setAuthor(data);
      } catch (error) {
        console.error("Failed to fetch community book author:", error);
      }
    }

    fetchAuthor();
  }, [book.authorId]);

  return (
    <div className="w-56 h-[377px] flex-shrink-0 flex flex-col bg-[#403A32] rounded-xl p-4 shadow-lg hover:bg-[#51483D] hover:scale-[1.02] transition-all duration-200">
      <Link
        href={`/community-book/${book._id}`}
        className="flex flex-col flex-1 min-h-0"
      >
        <div className="w-full h-48 flex-shrink-0 flex items-center justify-center mb-3">
          {/* book cover */}
          <img
            src={coverUrl}
            alt={book.title}
            className="max-h-full max-w-full object-contain rounded-md"
          />
        </div>
        {/* title, author, date */}
        <div className="flex flex-col gap-1 min-h-0">
          <h3 className="font-bold text-[#F0EBDD] text-base leading-snug line-clamp-2">
            {book.title}
          </h3>

          <p className="text-sm text-[#B7C4AE] line-clamp-2">{book.genre}</p>
        </div>

        <p className="text-xs text-[#B7C4AE] mt-auto pt-3">
          Published {book.datePublished}
        </p>
      </Link>

      {author && (
        <Link
          href={`/profile/${author._id}`}
          className="text-sm text-[#C18B65] hover:underline mt-1"
        >
          By {author.username}
        </Link>
      )}

      {/* favorite button */}
      <div className="mt-auto pt-3 flex justify-center">
        <FavoriteButton
          bookKey={book._id}
          bookTitle={book.title}
          bookCoverId={null}
          bookCoverUrl={book.coverImage || ""}
          bookAuthor={author?.username || "Community Author"}
          bookType="community"
        />
      </div>
    </div>
  );
}
