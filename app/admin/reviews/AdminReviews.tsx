"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as client from "../../../lib/client";
import { Review } from "../../types/review";
import Navigation from "../../components/Navigation";
import { useAccountContext } from "../../context/AccountContext";

export default function AdminReviews() {
  const { currentUser } = useAccountContext();
  const router = useRouter();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [watchlistOnly, setWatchlistOnly] = useState(false);

  useEffect(() => {
    async function fetchReviews() {
      // must be logged in and admin
      if (!currentUser) {
        router.replace("/login");
        return;
      }

      if (currentUser.role !== "admin") {
        router.replace("/home");
        return;
      }

      setWatchlist(currentUser.watchlist ?? []);

      try {
        const data = await client.fetchAllReviews();
        setReviews(data);
      } catch (error) {
        console.error("Failed to retrieve reviews:", error);
        setError("Failed to load reviews.");
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, [currentUser, router]);

  // filter reviews
  const filteredReviews = reviews
    .filter((review) => {
      const searchTerm = search.toLowerCase();
      // check if username, title, or review text includes search term
      const matchesSearch =
        review.username.toLowerCase().includes(searchTerm) ||
        review.book_title.toLowerCase().includes(searchTerm) ||
        review.review.toLowerCase().includes(searchTerm);
      // check if matches rating
      const matchesRating =
        rating === "all" || review.rating === Number(rating);
      // check if matches watchlist filter
      const matchesWatchlist =
        !watchlistOnly || watchlist.includes(review.user_id);
      // if all pass, include review
      return matchesSearch && matchesRating && matchesWatchlist;
    })
    // recents first
    .sort(
      (a, b) =>
        new Date(b.date_posted).getTime() - new Date(a.date_posted).getTime(),
    );

  async function handleDelete(reviewId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmed) return;

    try {
      await client.deleteReview(reviewId);

      setReviews((previousReviews) =>
        previousReviews.filter((review) => review._id !== reviewId),
      );
    } catch (error) {
      console.error("Failed to delete review:", error);
      setError("Failed to delete review.");
    }
  }

  function getBookLink(review: Review) {
    if (review.bookType === "community") {
      return `/community-book/${review.book_key}`;
    }

    return `/book/${review.book_key.split("/").pop()}`;
  }

  return (
    <div className="min-h-screen bg-[#263B35] text-[#F0EBDD]">
      <header className="bg-[#354C43] pb-5">
        {/* top navigation links */}
        <Navigation />

        <div className="flex justify-center p-1">
          {/* logo */}
          <Link href="/home" className="text-4xl font-serif">
            Bookshelf
          </Link>
        </div>

        <p className="text-center text-[#B7C4AE]">The book review website!</p>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-12">
        <div className="mb-8">
          <Link
            href="/admin"
            className="text-sm text-[#C18B65] hover:underline"
          >
            ← Admin Dashboard
          </Link>

          <h1 className="text-3xl font-serif mt-3">Manage Reviews</h1>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* text filter */}
          <input
            type="text"
            placeholder="Search by username, book, or review..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-[#354C43] text-[#F0EBDD] border border-[#52695E] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C18B65]"
          />
          {/* rating filter */}
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="bg-[#354C43] text-[#F0EBDD] border border-[#52695E] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C18B65]"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
          {/* watchlist filter */}
          <label className="flex items-center gap-2 text-sm text-[#B7C4AE]">
            <input
              type="checkbox"
              checked={watchlistOnly}
              onChange={(e) => setWatchlistOnly(e.target.checked)}
              className="accent-[#C18B65]"
            />
            Watchlist users only
          </label>
        </div>

        {error && <p className="text-red-300 mb-4">{error}</p>}
        
        {/* display reviews */}
        {loading ? (
          <p className="text-[#B7C4AE]">Loading reviews...</p>
        ) : filteredReviews.length === 0 ? (
          <p className="text-[#B7C4AE]">No reviews found.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredReviews.map((review) => (
              <div
                key={review._id}
                className="bg-[#403A32] rounded-xl p-6 shadow-lg hover:bg-[#51483D] transition-colors duration-200"
              >
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div>
                    <Link
                      href={`/profile/${review.user_id}`}
                      className="text-[#C18B65] hover:underline font-semibold"
                    >
                      {review.username}
                    </Link>

                    <p className="text-sm text-[#B7C4AE] mt-1">
                      {new Date(review.date_posted).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-[#C18B65]">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </span>

                    <button
                      onClick={() => handleDelete(review._id)}
                      className="text-red-300 hover:text-red-200 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <Link
                  href={getBookLink(review)}
                  className="block text-lg font-serif mt-4 hover:text-[#C18B65] transition-colors"
                >
                  {review.book_title}
                </Link>

                <p className="text-sm text-[#B7C4AE] mt-1">
                  By {review.book_author}
                </p>

                <p className="mt-4 leading-relaxed whitespace-pre-line">
                  {review.review}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
