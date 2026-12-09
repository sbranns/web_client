"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as client from "../../../lib/client";
import { User } from "../../types/user";
import Navigation from "../../components/Navigation";
import { useAccountContext } from "../../context/AccountContext";
import { useRouter } from "next/navigation";

export default function AdminUsers() {
  const { currentUser } = useAccountContext();
  const router = useRouter();

  const [users, setUsers] = useState<User[]>([]);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [role, setRole] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      // must be logged in and admin
      if (!currentUser) {
        router.replace("/login");
        return;
      }

      if (currentUser.role !== "admin") {
        router.replace("/home");
        return;
      }

      // check to see if user has watchlist else empty
      setWatchlist(currentUser.watchlist ?? []);

      try {
        const data = await client.findAllUsers();
        setUsers(data);
      } catch (error) {
        console.error("Failed to retrieve users:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, [currentUser, router]);

  async function handleWatchlist(userId: string) {
    // check if user is in watchlist
    const isOnWatchlist = watchlist.includes(userId);

    try {
      // add or remove from watchlist
      if (isOnWatchlist) {
        await client.removeFromWatchlist(userId);
        setWatchlist((prev) => prev.filter((id) => id !== userId));
      } else {
        await client.addToWatchlist(userId);
        setWatchlist((prev) => [...prev, userId]);
      }
    } catch (error) {
      console.error("Failed to update watchlist:", error);
    }
  }

  async function handleTopCritic(userId: string, isTopCritic: boolean) {
    try {
      await client.updateTopCritic(userId, !isTopCritic);

      // find user and update their isTopCritic attribute
      setUsers((prev) =>
        prev.map((user) =>
          user._id === userId && user.role === "critic"
            ? { ...user, isTopCritic: !isTopCritic }
            : user,
        ),
      );
    } catch (error) {
      console.error("Failed to update critic status:", error);
    }
  }

  // if role is all, get all. else if watchlist, get watchlist. else filter by specific role.
  const filteredUsers =
    role === "all"
      ? users
      : role === "watchlist"
        ? users.filter((user) => watchlist.includes(user._id))
        : users.filter((user) => user.role === role);

  return (
    <div className="min-h-screen bg-[#263B35] text-[#F0EBDD]">
      <header className="bg-[#354C43] pb-5">
        {/* top navigation links */}
        <Navigation />

        <div className="flex justify-center p-1">
          {/* logo */}
          <Link href="/home" className="text-4xl font-serif text-[#F0EBDD]">
            Bookshelf
          </Link>
        </div>

        <p className="text-center text-[#B7C4AE]">The book review website!</p>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <Link
              href="/admin"
              className="text-sm text-[#C18B65] hover:underline"
            >
              ← Admin Dashboard
            </Link>

            <h1 className="text-3xl font-serif mt-3">Manage Users</h1>
          </div>

          {/* filter by role or watchlist */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="bg-[#403A32] text-[#F0EBDD] rounded-lg px-4 py-2 border border-[#65756B] focus:outline-none focus:border-[#C18B65]"
          >
            <option value="all">All Roles</option>
            <option value="critic">Critics</option>
            <option value="author">Authors</option>
            <option value="admin">Admins</option>
            <option value="watchlist">Watchlist</option>
          </select>
        </div>
        {/* users table */}
        {loading ? (
          <p className="text-[#B7C4AE]">Loading users...</p>
        ) : filteredUsers.length === 0 ? (
          <p className="text-[#B7C4AE]">No users found.</p>
        ) : (
          <div className="bg-[#403A32] rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#263B35] text-[#B7C4AE]">
                  <tr>
                    <th className="p-4">Username</th>
                    <th className="p-4">Full Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Role Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr
                      key={user._id}
                      className="border-t border-[#65756B] hover:bg-[#51483D] transition-colors"
                    >
                      <td className="p-4">
                        <Link
                          href={`/profile/${user._id}`}
                          className="text-[#C18B65] hover:underline"
                        >
                          {user.username}
                        </Link>
                      </td>

                      <td className="p-4">
                        {user.showName
                          ? [user.firstName, user.lastName]
                              .filter(Boolean)
                              .join(" ") || "—"
                          : "—"}
                      </td>

                      <td className="p-4">{user.email}</td>

                      <td className="p-4 capitalize">{user.role}</td>

                      <td className="p-4">
                        {user.role === "critic" ? (
                          user.isTopCritic ? (
                            <span className="text-[#C18B65]">Top Critic</span>
                          ) : (
                            <span className="text-[#B7C4AE]">
                              Regular Critic
                            </span>
                          )
                        ) : user.role === "admin" ? (
                          "Administrator"
                        ) : (
                          "—"
                        )}
                      </td>

                      <td className="p-4">
                        <div className="flex flex-col items-start gap-2">
                          <Link
                            href={`/profile/${user._id}/edit`}
                            className="text-[#C18B65] hover:underline"
                          >
                            Edit Profile
                          </Link>

                          {user.role === "critic" && (
                            <button
                              onClick={() =>
                                handleTopCritic(user._id, user.isTopCritic)
                              }
                              className="text-sm text-[#F0EBDD] hover:text-[#C18B65]"
                            >
                              {user.isTopCritic
                                ? "Remove Top Critic"
                                : "Make Top Critic"}
                            </button>
                          )}

                          {user._id !== currentUser?._id &&
                            user.role !== "admin" && (
                              <button
                                onClick={() => handleWatchlist(user._id)}
                                className="text-sm text-[#F0EBDD] hover:text-[#C18B65]"
                              >
                                {watchlist.includes(user._id)
                                  ? "Remove from Watchlist"
                                  : "Add to Watchlist"}
                              </button>
                            )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
