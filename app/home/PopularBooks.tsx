"use client";

import { useState, useEffect } from "react";
import { Book } from "../../app/types/book";
import BookCard from "../components/BookCard";
import * as client from "../../lib/client";

export default function PopularBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await client.searchBooks("", 12);

        setBooks(data);
      } catch (error) {
        console.error("Failed to fetch books:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-serif pb-3">Popular Books</h2>
      <div className="book-scrollbar flex gap-3 overflow-x-auto p-5 bg-[#403A32] rounded-2xl">
        {/* show loading or display books */}
        {loading ? (
          <p className="py-5">Loading books...</p>
        ) : books.length > 0 ? (
          books.map((book) => <BookCard key={book.key} book={book} />)
        ) : (
          <p className="py-5">Unable to load books.</p>
        )}
      </div>
    </div>
  );
}
