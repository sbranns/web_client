"use client";

import { useState } from "react";
import { useAccountContext } from "../context/AccountContext";
import * as client from "../../lib/client";

export default function ReviewForm({
  bid,
  author,
  title,
  coverId,
  coverUrl = "",
  bookType = "open-library",
}: {
  bid: string;
  author: string;
  title: string;
  coverId: number | null;
  coverUrl?: string;
  bookType?: "open-library" | "community";
}) {
  const { currentUser } = useAccountContext();
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (!currentUser || currentUser.role != "critic") return null;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await client.submitReview({
        bid,
        userId: currentUser._id,
        review,
        rating,
        author,
        title,
        coverId,
        coverUrl,
        bookType,
      });

      setSubmitted(true);
    } catch (error) {
      console.error("Failed to submit review:", error);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-[#403A32] rounded-2xl p-6 shadow-lg">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <h3 className="text-xl font-bold text-[#F0EBDD]">Write a Review</h3>
        {/* rating */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              disabled={submitted}
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className={`cursor-pointer text-2xl ${
                star <= rating ? "text-[#C18B65]" : "text-[#65756B]"
              }`}
            >
              ★
            </button>
          ))}

          <span className="text-sm text-[#B7C4AE] ml-2">
            {rating > 0 ? `${rating}/5` : "Select a rating"}
          </span>
        </div>
        {/* text */}
        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="What did you think of this book?"
          rows={5}
          required
          className="w-full p-4 rounded-md bg-[#E8E2D3] text-[#263B35] border border-[#C9C0AE] placeholder:text-[#65756B] focus:outline-none resize-y"
          disabled={submitted}
        />
        {/* submit button */}
        <button
          type="submit"
          disabled={rating === 0 || !review.trim() || submitted}
          className="bg-[#263B35] border border-[#52695E] text-[#F0EBDD] hover:bg-[#354C43] disabled:opacity-40"
        >
          {submitted ? "Submitted" : "Submit Review"}
        </button>
      </form>
    </div>
  );
}
