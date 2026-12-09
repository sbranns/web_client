"use client";

import { useState, useEffect } from "react";
import { CommunityBook } from "../../app/types/communityBooks";
import CommunityBookCard from "../components/CommunityBookCard";
import * as client from "../../lib/client";

export default function RecentCommunityBooks() {
  const [books, setBooks] = useState<CommunityBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await client.findAllCommunityBooks();

        // put it in order with recents first
        const sortedBooks = data.sort(
          (a, b) =>
            new Date(b.datePublished).getTime() -
            new Date(a.datePublished).getTime(),
        );

        setBooks(sortedBooks.slice(0, 12));
      } catch (error) {
        console.error("Failed to fetch community books:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-serif pb-3">
        Recently Published Community Books
      </h2>

      <div className="book-scrollbar flex gap-3 overflow-x-auto p-5 bg-[#E8E2D3] rounded-2xl">
        {/* show loading ot display community books */}
        {loading ? (
          <p className="py-5 text-[#263B35]">Loading community books...</p>
        ) : books.length > 0 ? (
          books.map((book) => <CommunityBookCard key={book._id} book={book} />)
        ) : (
          <p className="py-5 text-[#263B35]">
            No community books have been published yet.
          </p>
        )}
      </div>
    </div>
  );
}
