"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import * as client from "../../../../lib/client";
import { User } from "../../../types/user";
import { Favorite } from "../../../types/favorites";
import FavoriteCard from "@/app/components/FavoriteCard";
import Navigation from "@/app/components/Navigation";

export default function UserFavorites() {
  const params = useParams<{ uid: string }>();
  const uid = params.uid;

  const [user, setUser] = useState<User | null>(null);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const userData = await client.findUserById(uid);
        const favoriteData = await client.findUserFavorites(uid);

        setUser(userData);
        setFavorites(favoriteData);
      } catch (error) {
        console.error("Failed to fetch user favorites:", error);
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
              {user ? `${user.username}'s Favorite Books` : "Favorite Books"}
            </h1>
            <p className="text-[#B7C4AE] mt-2">
              {favorites.length} {favorites.length === 1 ? "book" : "books"}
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
          <p className="text-[#B7C4AE]">Loading favorites...</p>
        ) : favorites.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 p-6 bg-[#354C43] rounded-2xl">
            {favorites.map((favorite) => (
              <FavoriteCard key={favorite._id} favorite={favorite} />
            ))}
          </div>
        ) : (
          <div className="bg-[#354C43] rounded-2xl p-10 text-center">
            <p className="text-[#B7C4AE]">
              {user
                ? `${user.username} hasn't favorited any books yet.`
                : "No favorites found."}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
