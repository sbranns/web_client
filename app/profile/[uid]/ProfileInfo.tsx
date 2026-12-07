"use client";

import { useEffect, useState } from "react";
import * as client from "../../../lib/client";
import { useParams, useRouter } from "next/navigation";
import { Favorite } from "../../types/favorites";
import { Review } from "../../types/review";
import FavoriteCard from "@/app/components/FavoriteCard";
import Link from "next/link";
import { useAccountContext } from "@/app/context/AccountContext";
import ReviewCard from "@/app/components/ReviewCard";
import { CommunityBook } from "../../types/communityBooks";
import CommunityBookCard from "@/app/components/CommunityBookCard";
import { User } from "@/app/types/user";

export default function ProfileInfo() {
  const params = useParams<{ uid: string }>();
  const uid = params.uid;

  const [user, setUser] = useState<User | null>(null);

  const [followers, setFollowers] = useState<User[]>([]);
  const [following, setFollowing] = useState<User[]>([]);

  const [isFollowing, setIsFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [checkingFollow, setCheckingFollow] = useState(true);

  const router = useRouter();
  const { currentUser } = useAccountContext();

  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  const [communityBooks, setCommunityBooks] = useState<CommunityBook[]>([]);
  const [loadingBooks, setLoadingBooks] = useState(true);

  const canReview = user?.role === "critic";

  useEffect(() => {
    if (currentUser && currentUser._id === uid) {
      router.replace("/profile");
      return;
    }

    async function fetchUser() {
      try {
        const data = await client.findUserById(uid);
        setUser(data);
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    }

    async function fetchFavorites() {
      try {
        const data = await client.findUserFavorites(uid, 5);
        setFavorites(data);
      } catch (error) {
        console.error("Failed to fetch favorites:", error);
      } finally {
        setLoadingFavorites(false);
      }
    }

    async function fetchReviews() {
      try {
        const data = await client.findUserReviews(uid, 6);
        setReviews(data);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      } finally {
        setLoadingReviews(false);
      }
    }

    async function fetchFollowers() {
      try {
        const data = await client.findFollowersById(uid);
        setFollowers(data);
      } catch (error) {
        console.error("Failed to fetch followers:", error);
      }
    }

    async function fetchFollowing() {
      try {
        const data = await client.findFollowingById(uid);
        setFollowing(data);
      } catch (error) {
        console.error("Failed to fetch following:", error);
      }
    }

    async function checkFollowing() {
      if (!currentUser) {
        setCheckingFollow(false);
        return;
      }

      try {
        const data = await client.findFollowingById(currentUser._id);
        setIsFollowing(data.some((user: User) => user._id === uid));
      } catch (error) {
        console.error("Failed to check following status:", error);
      } finally {
        setCheckingFollow(false);
      }
    }

    async function fetchCommunityBooks() {
      try {
        const data = await client.findCommunityBooksByAuthor(uid);
        setCommunityBooks(data);
      } catch (error) {
        console.error("Failed to fetch published books:", error);
      } finally {
        setLoadingBooks(false);
      }
    }

    fetchUser();
    fetchFavorites();
    fetchReviews();
    fetchFollowers();
    fetchFollowing();
    fetchCommunityBooks();

    if (currentUser) {
      checkFollowing();
    } else {
      setCheckingFollow(false);
    }
  }, [uid, currentUser, router]);

  if (!user) {
    return <p className="text-[#B7C4AE]">Loading profile...</p>;
  }

  async function handleFollowToggle() {
    if (!currentUser || followLoading) return;

    setFollowLoading(true);

    try {
      if (isFollowing) {
        await client.deleteFollow(currentUser._id, uid);
        setIsFollowing(false);

        setFollowers((prev) =>
          prev.filter((user) => user._id !== currentUser._id),
        );
      } else {
        await client.createFollow(currentUser._id, uid);
        setIsFollowing(true);

        setFollowers((prev) => [...prev, currentUser]);
      }
    } catch (error) {
      console.error("Failed to update follow status:", error);
    } finally {
      setFollowLoading(false);
    }
  }

  return (
    <div className="bg-[#263B35] text-[#F0EBDD]">
      <main className="max-w-7xl mx-auto px-5 py-12">
        <div className="max-w-5xl mx-auto bg-[#403A32] rounded-2xl p-8 shadow-lg">
          <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
            <div className="shrink-0">
              <img
                src={user.profileImage}
                alt={user.username}
                className="w-56 h-auto rounded-lg shadow-xl"
              />
            </div>

            <div className="flex flex-col gap-4 text-[#F0EBDD] flex-1">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-2xl font-serif">{user.username}</h1>

                      {user.role === "admin" && (
                        <span className="text-sm text-[#C18B65] font-semibold">
                          Admin
                        </span>
                      )}

                      {user.role === "author" && (
                        <span className="text-sm text-[#C18B65] font-semibold">
                          Author
                        </span>
                      )}

                      {user.role === "critic" && (
                        <span className="text-sm text-[#C18B65] font-semibold">
                          {user.isTopCritic ? "Top Critic" : "Critic"}
                        </span>
                      )}
                    </div>

                    {user.showName && (user.firstName || user.lastName) && (
                      <h2 className="text-xl text-[#B7C4AE] font-serif mt-1">
                        {[user.firstName, user.lastName]
                          .filter(Boolean)
                          .join(" ")}
                      </h2>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    {currentUser?.role === "admin" && (
                      <Link
                        href={`/profile/${uid}/edit`}
                        className="px-5 py-2 rounded-lg text-sm font-bold border border-[#B7C4AE] text-[#F0EBDD] hover:bg-[#51483D] transition-colors"
                      >
                        Edit Profile
                      </Link>
                    )}

                    {currentUser && (
                      <button
                        onClick={handleFollowToggle}
                        disabled={followLoading || checkingFollow}
                        className={`px-5 py-2 rounded-lg text-sm font-bold transition-colors ${
                          isFollowing
                            ? "bg-[#263B35] text-[#F0EBDD] hover:bg-red-900"
                            : "bg-[#C18B65] text-[#263B35] hover:bg-[#A45F3D]"
                        }`}
                      >
                        {followLoading
                          ? "Loading..."
                          : isFollowing
                            ? "Unfollow"
                            : "Follow"}
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-sm text-[#B7C4AE]">
                  Member since {user.dateJoined}
                </p>

                <div className="border-t border-[#65756B] pt-4">
                  <p className="leading-relaxed">{user.bio}</p>
                </div>

                {user.role === "author" &&
                  user.genres &&
                  user.genres.length > 0 && (
                    <div className="border-t border-[#65756B] pt-4">
                      <h3 className="text-sm text-[#B7C4AE] mb-2">Genres</h3>
                      <div className="flex flex-wrap gap-2">
                        {user.genres.map((genre: string) => (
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
                    href={`/profile/${uid}/followers`}
                    className="hover:underline"
                  >
                    <span className="font-bold">{followers.length}</span>{" "}
                    <span className="text-[#B7C4AE]">Followers</span>
                  </Link>

                  <Link
                    href={`/profile/${uid}/following`}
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
      </main>

      {user.role === "author" && (
        <section className="max-w-7xl mx-auto px-5 mt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif pb-3">
              {user.username}'s Published Books
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 p-6 bg-[#354C43] text-[#F0EBDD] rounded-2xl">
            {loadingBooks ? (
              <p className="text-[#B7C4AE]">Loading books...</p>
            ) : communityBooks.length > 0 ? (
              communityBooks.map((book: CommunityBook) => (
                <CommunityBookCard key={book._id} book={book} />
              ))
            ) : (
              <p className="text-[#B7C4AE]">No published books yet.</p>
            )}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-5 mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif pb-3">
            {user.username}'s Favorite Books
          </h2>

          <Link
            href={`/profile/${uid}/favorites`}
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
            <h2 className="text-2xl font-serif pb-3">
              {user.username}'s Reviews
            </h2>

            <Link
              href={`/profile/${uid}/reviews`}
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
