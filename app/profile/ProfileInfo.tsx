"use client";

import { useEffect, useState } from "react";
import * as client from "../../lib/client";
import { User } from "../types/user";
import { Favorite } from "../types/favorites";
import { Review } from "../types/review";
import FavoriteCard from "@/app/components/FavoriteCard";
import Link from "next/link";
import { useAccountContext } from "../context/AccountContext";
import ReviewCard from "../components/ReviewCard";
import { CommunityBook } from "../types/communityBooks";
import CommunityBookCard from "../components/CommunityBookCard";

export default function ProfileInfo() {
  const { currentUser } = useAccountContext();

  const [followers, setFollowers] = useState<User[]>([]);
  const [following, setFollowing] = useState<User[]>([]);

  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  const [communityBooks, setCommunityBooks] = useState<CommunityBook[]>([]);
  const [loadingCommunityBooks, setLoadingCommunityBooks] = useState(true);

  useEffect(() => {
    if (!currentUser) return;

    async function fetchFavorites() {
      try {
        const data = await client.findUserFavorites(currentUser._id, 5);
        setFavorites(data);
      } catch (error) {
        console.error("Failed to fetch favorites:", error);
      } finally {
        setLoadingFavorites(false);
      }
    }

    async function fetchReviews() {
      if (currentUser.role === "author") {
        setLoadingReviews(false);
        return;
      }

      try {
        const data = await client.findUserReviews(currentUser._id, 6);
        setReviews(data);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      } finally {
        setLoadingReviews(false);
      }
    }

    async function fetchFollowers() {
      try {
        const data = await client.findFollowersById(currentUser._id);
        setFollowers(data);
      } catch (error) {
        console.error("Failed to fetch followers:", error);
      }
    }

    async function fetchFollowing() {
      try {
        const data = await client.findFollowingById(currentUser._id);
        setFollowing(data);
      } catch (error) {
        console.error("Failed to fetch following:", error);
      }
    }

    async function fetchCommunityBooks() {
      if (currentUser.role !== "author") {
        setLoadingCommunityBooks(false);
        return;
      }

      try {
        const data = await client.findCommunityBooksByAuthor(currentUser._id);
        setCommunityBooks(data);
      } catch (error) {
        console.error("Failed to fetch community books:", error);
      } finally {
        setLoadingCommunityBooks(false);
      }
    }

    fetchFavorites();
    fetchReviews();
    fetchFollowers();
    fetchFollowing();
    fetchCommunityBooks();
  }, [currentUser]);

  if (!currentUser) {
    return null;
  }

  const showName = currentUser.showName || false;
  const canReview = currentUser.role === "critic";

  return (
    <div className="bg-[#263B35] text-[#F0EBDD]">
      <div className="max-w-7xl mx-auto px-5 py-12">
        <div className="max-w-5xl mx-auto bg-[#403A32] rounded-2xl p-8 shadow-lg">
          <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
            <div className="shrink-0">
              <img
                src={currentUser.profileImage}
                alt={currentUser.username}
                className="w-56 h-auto rounded-lg shadow-xl"
              />
            </div>

            <div className="flex flex-col gap-4 text-[#F0EBDD] flex-1 min-w-0">
              <div className="flex items-center w-full">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-serif">
                    {currentUser.username}
                  </h1>

                  {currentUser.role === "admin" && (
                    <span className="text-sm text-[#C18B65] font-semibold">
                      Admin
                    </span>
                  )}

                  {currentUser.role === "author" && (
                    <span className="text-sm text-[#C18B65] font-semibold">
                      Author
                    </span>
                  )}

                  {currentUser.role === "critic" && (
                    <span className="text-sm text-[#C18B65] font-semibold">
                      {currentUser.isTopCritic ? "Top Critic" : "Critic"}
                    </span>
                  )}
                </div>

                <div className="ml-auto flex gap-3 shrink-0">
                  {currentUser.role === "author" && (
                    <Link
                      href="/publish-book"
                      className="px-7 py-3 rounded-md border border-[#C18B65] text-[#C18B65] hover:bg-[#C18B65] hover:text-[#263B35] transition-colors whitespace-nowrap"
                    >
                      Publish Book
                    </Link>
                  )}

                  <Link
                    href="/profile/edit"
                    className="px-7 py-3 rounded-md border border-[#B7C4AE] text-[#F0EBDD] hover:bg-[#51483D] transition-colors whitespace-nowrap"
                  >
                    Edit Profile
                  </Link>
                </div>
              </div>

              {showName && (
                <h1 className="text-xl text-[#B7C4AE] font-serif">
                  {currentUser.firstName} {currentUser.lastName}
                </h1>
              )}

              <p className="text-sm text-[#B7C4AE]">
                Member since {currentUser.dateJoined}
              </p>

              <div className="flex flex-col gap-2 text-sm text-[#B7C4AE]">
                <p>
                  <span className="font-semibold text-[#F0EBDD]">Email:</span>{" "}
                  {currentUser.email}
                </p>
                <p>
                  <span className="font-semibold text-[#F0EBDD]">Phone:</span>{" "}
                  {currentUser.phone}
                </p>
              </div>

              <div className="border-t border-[#65756B] pt-4">
                <p className="leading-relaxed">{currentUser.bio}</p>
              </div>

              {currentUser.role === "author" &&
                currentUser.genres &&
                currentUser.genres.length > 0 && (
                  <div className="border-t border-[#65756B] pt-4">
                    <h3 className="text-sm text-[#B7C4AE] mb-2">Genres</h3>
                    <div className="flex flex-wrap gap-2">
                      {currentUser.genres.map((genre: string) => (
                        <span
                          key={genre}
                          className="px-3 py-1 rounded-full bg-[#263B35] text-sm text-[#C18B65]"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              <div className="flex gap-6 border-t border-[#65756B] pt-4">
                <Link
                  href={`/profile/${currentUser._id}/followers`}
                  className="hover:underline"
                >
                  <span className="font-bold">{followers.length}</span>{" "}
                  <span className="text-[#B7C4AE]">Followers</span>
                </Link>

                <Link
                  href={`/profile/${currentUser._id}/following`}
                  className="hover:underline"
                >
                  <span className="font-bold">{following.length}</span>{" "}
                  <span className="text-[#B7C4AE]">Following</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {currentUser.role === "author" && (
        <section className="max-w-7xl mx-auto px-5 mt-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-serif">My Published Books</h2>

            <Link
              href="/publish-book"
              className="px-4 py-2 text-sm text-[#C18B65] hover:underline"
            >
              Publish Another Book →
            </Link>
          </div>

          <div className="p-6 bg-[#354C43] text-[#F0EBDD] rounded-2xl">
            {loadingCommunityBooks ? (
              <p className="text-[#B7C4AE]">Loading published books...</p>
            ) : communityBooks.length > 0 ? (
              <div className="flex gap-5 overflow-x-auto pb-4">
                {communityBooks.map((book) => (
                  <CommunityBookCard key={book._id} book={book} />
                ))}
              </div>
            ) : (
              <p className="text-[#B7C4AE]">
                You haven't published any books yet.
              </p>
            )}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-5 mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif pb-3">Your Favorite Books</h2>

          <Link
            href={`/profile/${currentUser._id}/favorites`}
            className="px-4 py-2 text-sm text-[#C18B65] hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 p-6 bg-[#354C43] rounded-2xl">
          {loadingFavorites ? (
            <p className="text-[#B7C4AE]">Loading books...</p>
          ) : favorites.length > 0 ? (
            favorites.map((favorite) => (
              <FavoriteCard key={favorite._id} favorite={favorite} />
            ))
          ) : (
            <p className="text-[#B7C4AE]">No favorites.</p>
          )}
        </div>
      </section>

      {canReview && (
        <section className="max-w-7xl mx-auto px-5 pb-10 mt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif pb-3">Your Reviews</h2>

            <Link
              href={`/profile/${currentUser._id}/reviews`}
              className="px-4 py-2 text-sm text-[#C18B65] hover:underline"
            >
              View all →
            </Link>
          </div>

          <div className="flex flex-col gap-4 p-5 bg-[#354C43] rounded-2xl">
            {loadingReviews ? (
              <p className="text-[#B7C4AE]">Loading reviews...</p>
            ) : reviews.length > 0 ? (
              reviews.map((review) => (
                <ReviewCard
                  key={review._id}
                  review={review}
                  onDelete={(reviewId) =>
                    setReviews((prev) =>
                      prev.filter((review) => review._id !== reviewId),
                    )
                  }
                />
              ))
            ) : (
              <p className="text-[#B7C4AE]">No reviews yet.</p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
