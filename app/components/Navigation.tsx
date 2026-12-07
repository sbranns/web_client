"use client";

import Link from "next/link";
import { useAccountContext } from "../context/AccountContext";
import { useRouter } from "next/navigation";
import * as client from "../../lib/client";

export default function Navigation() {
  const { currentUser, setCurrentUser } = useAccountContext();
  const router = useRouter();

  async function handleLogout() {
    try {
      await client.logout();
      setCurrentUser(null);
      router.replace("/login");
    } catch (error) {
      console.error("Failed to log out:", error);
    }
  }

  return (
    <nav className="w-full px-5 py-3 flex justify-between items-center text-sm text-[#F0EBDD]">
      {/* Left side */}
      <div className="flex items-center gap-6">
        <Link href="/home" className="hover:text-[#C18B65] hover:underline">
          Home
        </Link>

        <Link href="/search" className="hover:text-[#C18B65] hover:underline">
          Browse
        </Link>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-6">
        {currentUser ? (
          <>
            <p>Hello, {currentUser.username}</p>

            <Link
              href="/profile"
              className="hover:text-[#C18B65] hover:underline"
            >
              Profile
            </Link>

            {currentUser.role === "admin" && (
              <Link href="/admin" className="text-[#C18B65] hover:underline">
                Admin
              </Link>
            )}

            <button
              className="hover:text-[#C18B65] hover:underline cursor-pointer"
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="hover:text-[#C18B65] hover:underline"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="hover:text-[#C18B65] hover:underline"
            >
              Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
