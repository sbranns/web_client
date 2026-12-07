"use client";

import Link from "next/link";
import { useAccountContext } from "../context/AccountContext";
import Navigation from "../components/Navigation";

export default function AdminDashboard() {
  const { currentUser } = useAccountContext();

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#263B35] flex items-center justify-center text-[#F0EBDD]">
        Please sign in to access this page.
      </div>
    );
  }

  if (currentUser.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#263B35] flex items-center justify-center text-[#F0EBDD]">
        You do not have permission to access this page.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#263B35] text-[#F0EBDD]">
      <header className="bg-[#354C43] pb-5">
        <Navigation />

        <div className="flex justify-center p-1">
          <Link href="/home" className="text-4xl font-serif">
            Bookshelf
          </Link>
        </div>

        <p className="text-center text-[#B7C4AE]">The book review website!</p>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-[#F0EBDD]">Administration</h1>
          <p className="text-[#B7C4AE] mt-2">
            Manage Bookshelf and its community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/admin/users"
            className="bg-[#403A32] rounded-xl p-6 shadow-lg hover:bg-[#51483D] hover:scale-[1.01] transition-all duration-200"
          >
            <h2 className="text-xl font-bold text-[#F0EBDD] mb-2">Users</h2>
            <p className="text-sm text-[#B7C4AE]">
              View accounts, edit profiles, and manage user roles.
            </p>
          </Link>

          <Link
            href="/admin/reviews"
            className="bg-[#403A32] rounded-xl p-6 shadow-lg hover:bg-[#51483D] hover:scale-[1.01] transition-all duration-200"
          >
            <h2 className="text-xl font-bold text-[#F0EBDD] mb-2">Reviews</h2>
            <p className="text-sm text-[#B7C4AE]">
              Search, browse, and moderate community reviews.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
