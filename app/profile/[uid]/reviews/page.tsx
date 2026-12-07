"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import * as client from "../../../../lib/client";
import { User } from "../../../types/user";
import { Review } from "../../../types/review";
import Navigation from "@/app/components/Navigation";
import ReviewCard from "@/app/components/ReviewCard";

export default function UserReviewsPage() {
  const { uid } = useParams<{ uid: string }>();

  const [user, setUser] = useState<User | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const userData = await client.findUserById(uid);
        const reviewData = await client.findUserReviews(uid);

        setUser(userData);
        setReviews(reviewData);
      } catch (error) {
        console.error("Failed to fetch user reviews:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [uid]);

  return (
    <div className="min-h-screen bg-[#263B35] text-[#F0EBDD]">
      <header className="bg-[#354C43] pb-6">
        <Navigation />
        <div className="flex justify-center p-1">
          <Link href="/home" className="text-4xl font-serif">
            Bookshelf
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif">
              {user ? `${user.username}'s Reviews` : "User Reviews"}
            </h1>
            <p className="text-[#B7C4AE] mt-2">
              {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
            </p>
          </div>

          <Link
            href={`/profile/${uid}`}
            className="text-sm text-[#C18B65] hover:underline"
          >
            ← Back to Profile
          </Link>
        </div>

        {loading ? (
          <p className="text-[#B7C4AE]">Loading reviews...</p>
        ) : reviews.length > 0 ? (
          <div className="flex flex-col gap-4 p-6 bg-[#354C43] rounded-2xl">
            {reviews.map((review) => (
              <ReviewCard
                key={review._id}
                review={review}
                onDelete={(reviewId) =>
                  setReviews((prev) =>
                    prev.filter((review) => review._id !== reviewId),
                  )
                }
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#354C43] rounded-2xl p-10 text-center">
            <p className="text-[#B7C4AE]">
              {user
                ? `${user.username} hasn't written any reviews yet.`
                : "No reviews found."}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
