"use client";

import { Review } from "../types/review";
import Link from "next/link";
import { useAccountContext } from "../context/AccountContext";
import * as client from "../../lib/client";

export default function ReviewCard({
  review,
  onDelete,
}: {
  review: Review;
  onDelete?: (reviewId: string) => void;
}) {
  const { currentUser } = useAccountContext();
  // check book type since this determines link and book cover
  const isCommunityBook = review.bookType === "community";

  const bookId = isCommunityBook
    ? review.book_key
    : review.book_key.split("/").pop();

  const bookUrl = isCommunityBook
    ? `/community-book/${bookId}`
    : `/book/${bookId}`;

  // determine if user can delete it
  const canDelete =
    currentUser?.role === "admin" ||
    (currentUser?.role === "critic" && currentUser._id === review.user_id);

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this review?")) {
      return;
    }

    try {
      await client.deleteReview(review._id);
      onDelete?.(review._id);
    } catch (error) {
      console.error("Failed to delete review:", error);
    }
  }

  const coverUrl = isCommunityBook
    ? review.book_cover_url || "/images/no-cover.png"
    : review.book_cover_id
      ? `https://covers.openlibrary.org/b/id/${review.book_cover_id}-M.jpg`
      : "/images/no-cover.png";

  return (
    <div className="flex gap-5 p-5 bg-[#403A32] text-[#F0EBDD] rounded-xl w-full">
      {/* cover */}
      <Link href={bookUrl} className="shrink-0">
        <img
          src={coverUrl}
          alt={review.book_title}
          onError={(e) => {
            e.currentTarget.src = "/images/no-cover.png";
          }}
          className="w-24 h-36 object-contain rounded-md"
        />
      </Link>
      {/* title and author */}
      <div className="flex flex-col flex-1 min-w-0">
        <Link
          href={bookUrl}
          className="font-serif text-xl hover:text-[#C18B65] hover:underline"
        >
          {review.book_title}
        </Link>

        <p className="text-sm text-[#B7C4AE]">By {review.book_author}</p>
        {/* rating */}
        <div className="flex items-center gap-2 mt-2">
          <div className="flex text-lg">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={
                  star <= review.rating ? "text-[#C18B65]" : "text-[#65756B]"
                }
              >
                ★
              </span>
            ))}
          </div>

          <span className="text-sm text-[#B7C4AE]">{review.rating}/5</span>
        </div>
        {/* review */}
        <p className="text-sm mt-3 line-clamp-3">{review.review}</p>
        {/* user and date */}
        <div className="flex-col items-center mt-3">
          <Link
            href={`/profile/${review.user_id}`}
            className="text-sm text-[#B7C4AE] hover:text-[#C18B65] hover:underline"
          >
            {review.username}
          </Link>

          <p className="text-xs text-[#B7C4AE]">
            {new Date(review.date_posted).toLocaleDateString()}
          </p>
        </div>
        {/* delete */}
        {canDelete && (
          <button
            onClick={handleDelete}
            className="text-red-300 text-sm hover:underline mt-3 self-start"
          >
            Delete Review
          </button>
        )}
      </div>
    </div>
  );
}
