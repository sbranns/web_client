"use client";

import { useEffect, useState } from "react";
import * as client from "../../lib/client";
import { Review } from "../types/review";
import ReviewCard from "@/app/components/ReviewCard";

export default function RecentReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const data = await client.fetchRecentReviews(8);
        setReviews(data);
      } catch (error) {
        console.error("Failed to fetch recent reviews:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, []);

  // if loading or no reviews, show proper text
  if (loading) {
    return <p className="text-[#B7C4AE]">Loading reviews...</p>;
  }
  if (reviews.length === 0) {
    return <p className="text-[#B7C4AE]">No recent reviews.</p>;
  }

  return (
    <div className="mt-14">
      <h2 className="text-2xl font-serif pb-3">Recent Community Reviews</h2>

      <div className="flex flex-col gap-4 p-5 bg-[#354C43] rounded-2xl">
        {/* show reviews */}
        {reviews.map((review) => (
          <ReviewCard
            key={review._id}
            review={review}
            onDelete={(reviewId: string) =>
              setReviews((prev) =>
                prev.filter((review) => review._id !== reviewId),
              )
            }
          />
        ))}
      </div>
    </div>
  );
}
