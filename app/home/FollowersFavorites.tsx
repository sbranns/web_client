"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as client from "../../lib/client";
import { useAccountContext } from "../context/AccountContext";
import { User } from "../types/user";
import { Favorite } from "../types/favorites";
import FavoriteCard from "../components/FavoriteCard";

export default function FollowersFavorite() {
  const { currentUser } = useAccountContext();
  const [favorites, setFavorites] = useState<
    { favorite: Favorite; username: string }[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFavorites() {
      if (!currentUser) return null;

      try {
        // get following
        const following: User[] = await client.findFollowingById(
          currentUser._id,
        );
        // get at most 5 favorites from each following user
        const allFavorites = await Promise.all(
          following.map(async (user) => {
            const userFavorites = await client.findUserFavorites(user._id, 5);

            return userFavorites.map((favorite: Favorite) => ({
              favorite,
              username: user.username,
            }));
          }),
        );

        // recents first
        const sortedFavorites = allFavorites
          .flat()
          .sort(
            (a, b) =>
              new Date(b.favorite.dateAdded).getTime() -
              new Date(a.favorite.dateAdded).getTime(),
          );

        setFavorites(sortedFavorites.slice(0, 8));
      } catch (error) {
        console.error("Failed to fetch followers' favorites:", error);
      } finally {
        setLoading(false);
      }
    }

    if (currentUser) {
      fetchFavorites();
    } else {
      setLoading(false);
    }
  }, [currentUser]);

  if (!currentUser) return null;
  if (loading) return <p className="text-[#B7C4AE]">Loading favorites...</p>;

  return (
    <div className="mt-14">
      <h2 className="text-2xl font-serif mb-3">
        Recently Favorited by People You Follow
      </h2>

      <div className="p-5 bg-[#354C43] rounded-2xl">
        {favorites.length > 0 ? (
          <div className="flex flex-wrap gap-4">
            {favorites.map(({ favorite, username }) => (
              <div key={favorite._id} className="flex flex-col gap-2">
                <p className="text-sm text-[#B7C4AE]">
                  <Link
                    href={`/profile/${favorite.userId}`}
                    className="text-[#F0EBDD] font-bold hover:underline"
                  >
                    {username}
                  </Link>
                  {" favorited"}
                </p>

                <FavoriteCard favorite={favorite} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[#B7C4AE]">
            No recent favorites from people you follow.
          </p>
        )}
      </div>
    </div>
  );
}
