"use client";

import { useEffect, useState } from "react";
import * as client from "../../lib/client";
import { User } from "../types/user";
import Link from "next/link";
import Navigation from "@/app/components/Navigation";

export default function FollowList({
  uid,
  type,
}: {
  uid: string;
  type: "followers" | "following"; // determines which to display
}) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [userData, userList] = await Promise.all([
          client.findUserById(uid),
          // get followers or following
          type === "followers"
            ? client.findFollowersById(uid)
            : client.findFollowingById(uid),
        ]);

        setUser(userData);
        setUsers(userList);
      } catch (error) {
        console.error(`Failed to fetch ${type}:`, error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [uid, type]);

  const title = type === "followers" ? "Followers" : "Following";

  return (
    <div className="min-h-screen">
      <header className="bg-[#354C43] pb-6">
        <Navigation />

        <div className="flex justify-center p-1">
          <Link href="/home" className="text-4xl font-serif text-[#F0EBDD]">
            Bookshelf
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif text-[#F0EBDD]">
              {/* set title for the page */}
              {user ? `${user.username}'s ${title}` : title}
            </h1>

            <p className="text-[#B7C4AE] mt-2">
              {/* displays number of followers/following */}
              {users.length} {users.length === 1 ? "user" : "users"}
            </p>
          </div>

          <Link
            href={`/profile/${uid}`}
            className="text-sm text-[#C18B65] hover:underline"
          >
            ← Back to Profile
          </Link>
        </div>

        {/* show loading or display followers/following */}
        {loading ? (
          <p className="text-[#B7C4AE]">Loading users...</p>
        ) : users.length > 0 ? (
          <div className="flex flex-col gap-4 p-6 bg-[#403A32] rounded-2xl">
            {users.map((user) => (
              <Link
                key={user._id}
                href={`/profile/${user._id}`}
                className="flex items-center gap-5 p-4 rounded-xl hover:bg-[#51483D] transition-colors"
              >
                {/* profile image */}
                <img
                  src={user.profileImage || "/images/default-avatar.png"}
                  alt={user.username}
                  className="w-16 h-16 rounded-full object-cover"
                />
                {/* username and name */}
                <div className="flex flex-col">
                  <span className="text-[#F0EBDD] font-bold text-lg">
                    {user.username}
                  </span>
                  {user.showName ? (
                    <span className="text-sm text-[#B7C4AE]">
                      {user.firstName} {user.lastName}
                    </span>
                  ) : null}
                </div>

                <span className="ml-auto text-[#B7C4AE] text-sm">
                  View Profile →
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-[#403A32] rounded-2xl p-10 text-center">
            <p className="text-[#B7C4AE]">
              {type === "followers"
                ? "No followers yet."
                : "Not following anyone yet."}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
