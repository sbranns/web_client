"use client";

import { useEffect, useState } from "react";
import * as client from "../../lib/client";
import { useAccountContext } from "../context/AccountContext";
import { User } from "../types/user";
import { Review } from "../types/review";
import ReviewCard from "../components/ReviewCard";

export default function FollowersReviews() {
  const { currentUser } = useAccountContext();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReviews() {
      try {
        if (!currentUser) return null;

        const following: User[] = await client.findFollowingById(
          currentUser._id,
        );

        const followingReviews = await Promise.all(
          following.map(async (user) => {
            const userReviews = await client.findUserReviews(user._id, 5);

            return userReviews;
          }),
        );

        const allReviews: Review[] = followingReviews.flat();

        allReviews.sort(
          (a, b) =>
            new Date(b.date_posted).getTime() -
            new Date(a.date_posted).getTime(),
        );

        setReviews(allReviews.slice(0, 8));
      } catch (error) {
        console.error("Failed to fetch followers' reviews:", error);
      } finally {
        setLoading(false);
      }
    }

    if (currentUser) {
      fetchReviews();
    } else {
      setLoading(false);
    }
  }, [currentUser]);

  async function handleDelete(reviewId: string) {
    if (!confirm("Are you sure you want to delete this review?")) {
      return;
    }

    try {
      await client.deleteReview(reviewId);

      setReviews(reviews.filter((review) => review._id !== reviewId));
    } catch (error) {
      console.error("Failed to delete review:", error);
    }
  }

  if (!currentUser) {
    return null;
  }

  if (loading) {
    return <p className="text-[#B7C4AE]">Loading reviews...</p>;
  }

  return (
    <div className="mt-14">
      <h2 className="text-2xl font-serif mb-3">
        Recent Reviews from People You Follow
      </h2>

      <div className="flex flex-col gap-4 p-5 bg-[#354C43] rounded-2xl">
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <ReviewCard
              key={review._id}
              review={review}
              onDelete={(reviewId: string) =>
                setReviews((prev) =>
                  prev.filter((review) => review._id !== reviewId),
                )
              }
            />
          ))
        ) : (
          <p className="text-[#B7C4AE]">
            No recent reviews from people you follow.
          </p>
        )}
      </div>
    </div>
  );
}
