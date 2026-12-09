"use client";

import { Review } from "../types/review";
import ReviewForm from "./ReviewForm";
import Link from "next/link";
import { useAccountContext } from "../context/AccountContext";
import * as client from "../../lib/client";

export default function BookReviews({
  bid,
  author,
  title,
  coverId,
  coverUrl = "",
  reviews,
  bookType = "open-library",
}: {
  bid: string;
  author: string;
  title: string;
  coverId: number | null;
  coverUrl?: string;
  reviews: Review[];
  bookType?: "open-library" | "community";
}) {
  const { currentUser } = useAccountContext();

  async function handleDelete(reviewId: string) {
    if (!confirm("Are you sure you want to delete this review?")) return;

    try {
      await client.deleteReview(reviewId);
      window.location.reload();
    } catch (error) {
      console.error("Failed to delete review:", error);
    }
  }

  return (
    <div className="max-w-5xl mx-auto mt-14">
      <h2 className="text-3xl font-serif text-[#F0EBDD] mb-6">Reviews</h2>
      {/* review input */}
      <div className="p-4">
        <ReviewForm
          bid={bid}
          author={author}
          title={title}
          coverId={coverId}
          coverUrl={coverUrl}
          bookType={bookType}
        />
      </div>
      {/* display reviews. Not using ReviewCard cuz slightly different info and layout */}
      <div className="flex flex-col gap-4 p-5 bg-[#354C43] rounded-2xl max-h-[600px] overflow-y-auto">
        {reviews.length > 0 ? (
          reviews.map((review) => {
            //determine if can be deleted
            const canDelete =
              currentUser?.role === "admin" ||
              (currentUser?.role === "critic" &&
                currentUser?._id === review.user_id);

            return (
              <div
                key={review._id}
                className="bg-[#403A32] text-[#F0EBDD] rounded-xl p-5"
              >
                <div className="flex justify-between items-center gap-4">
                  {/* username */}
                  <Link
                    href={`/profile/${review.user_id}`}
                    className="font-semibold text-[#C18B65] hover:underline"
                  >
                    {review.username}
                  </Link>
                  {/* star rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex text-lg">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={
                            star <= review.rating
                              ? "text-[#C18B65]"
                              : "text-[#65756B]"
                          }
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-[#B7C4AE]">
                      {review.rating}/5
                    </span>
                  </div>
                </div>
                {/* review text */}
                <p className="mt-3 leading-relaxed">{review.review}</p>
                {/* date */}
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xs text-[#B7C4AE]">
                    {new Date(review.date_posted).toLocaleDateString()}
                  </span>
                  {/* delete */}
                  {canDelete && (
                    <button
                      onClick={() => handleDelete(review._id)}
                      className="text-red-300 text-sm hover:underline"
                    >
                      Delete Review
                    </button>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-[#B7C4AE]">No reviews yet.</p>
        )}
      </div>
    </div>
  );
}
