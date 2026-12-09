"use client";

import { useEffect, useState } from "react";
import { useAccountContext } from "../context/AccountContext";
import * as client from "../../lib/client";
import { Favorite } from "../types/favorites";

export default function FavoriteButton({
  bookKey,
  bookTitle,
  bookCoverId,
  bookCoverUrl = "",
  bookAuthor,
  bookType = "open-library",
}: {
  bookKey: string;
  bookTitle: string;
  bookCoverId: number | null;
  bookCoverUrl?: string;
  bookAuthor: string;
  bookType?: "open-library" | "community";
}) {
  const { currentUser } = useAccountContext();

  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!currentUser) return;

    const checkFavorite = async () => {
      // determines if favorited or not
      setLoading(true);

      try {
        const favorites = await client.findUserFavorites(currentUser._id);
        // check favorited books and see if the book id/type matches
        const alreadyFavorited = favorites.some(
          (favorite: Favorite) =>
            favorite.bookKey === bookKey &&
            (favorite.bookType || "open-library") === bookType,
        );

        setIsFavorite(alreadyFavorited);
      } catch (error) {
        console.error("Failed to check favorites:", error);
      } finally {
        setLoading(false);
      }
    };

    checkFavorite();
  }, [currentUser, bookKey, bookType]);

  const toggleFavorite = async () => {
    if (!currentUser || loading) return;

    setLoading(true);

    try {
      // add or remove favorite
      if (isFavorite) {
        await client.removeFavorite(currentUser._id, bookKey, bookType);
        setIsFavorite(false);
      } else {
        await client.addFavorite(currentUser._id, {
          bookKey,
          bookTitle,
          bookCoverId,
          bookCoverUrl,
          bookAuthor,
          bookType,
        });
        setIsFavorite(true);
      }
    } catch (error) {
      console.error("Failed to update favorite:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) return null;

  return (
    <button
      type="button"
      onClick={toggleFavorite}
      disabled={loading}
      className="px-4 py-2 rounded-md border border-[#B7C4AE] text-[#F0EBDD] hover:bg-[#51483D] transition-colors disabled:opacity-50"
    >
      {loading ? "Loading..." : isFavorite ? "♥" : "♡"}
    </button>
  );
}
