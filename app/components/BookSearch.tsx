"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BookSearch({ keyword = "" }: { keyword?: string }) {
  const router = useRouter();
  const [search, setSearch] = useState(keyword);

  function handleSearch() {
    const query = search.trim();

    if (!query) return;

    router.push(`/search?keyword=${encodeURIComponent(query)}`);
  }

  return (
    <div className="pt-10 flex justify-center items-center px-5">
      <div className="relative w-full max-w-xl">
        {/* search bar */}
        <input
          className="w-full rounded-full pl-5 pr-14 p-3 bg-[#E8E2D3] text-[#263B35] placeholder-[#65756B] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />
        {/* search icon/button */}
        <button
          className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full w-10 h-10 flex items-center justify-center cursor-pointer text-[#263B35] hover:text-[#A45F3D]"
          onClick={handleSearch}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </button>
      </div>
    </div>
  );
}
