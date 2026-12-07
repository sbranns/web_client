"use client";

import Link from "next/link";
import BookSearch from "../components/BookSearch";
import { useEffect, useState } from "react";
import * as client from "../../lib/client";
import BookCard from "../components/BookCard";
import CommunityBookCard from "../components/CommunityBookCard";
import { Book } from "../types/book";
import { CommunityBook } from "../types/communityBooks";
import { useSearchParams } from "next/navigation";
import Navigation from "../components/Navigation";

const fictionGenres = [
  "All Genres",
  "Fantasy",
  "Science Fiction",
  "Mystery",
  "Thriller",
  "Romance",
  "Horror",
  "Historical Fiction",
  "Literary Fiction",
  "Adventure",
  "Drama",
];

const nonfictionGenres = [
  "All Genres",
  "Biography & Memoir",
  "History",
  "Philosophy",
  "Psychology",
  "Science",
  "Politics",
  "Economics",
  "Self-Help",
  "Religion",
  "Travel",
];

export default function Search() {
  const searchParams = useSearchParams();
  const keyword = searchParams.get("keyword") || "";

  const [searchIn, setSearchIn] = useState("open-library");
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("All Genres");

  const [books, setBooks] = useState<Book[]>([]);
  const [communityBooks, setCommunityBooks] = useState<CommunityBook[]>([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBooks = async () => {
      if (searchIn === "community") {
        if (!keyword.trim()) {
          setCommunityBooks([]);
          return;
        }

        setLoading(true);

        try {
          const results = await client.findAllCommunityBooks();

          const filteredBooks = results.filter((book) => {
            const searchTerm = keyword.trim().toLowerCase();

            return (
              book.title.toLowerCase().includes(searchTerm) ||
              book.genre.toLowerCase().includes(searchTerm)
            );
          });

          setCommunityBooks(filteredBooks);
        } catch (error) {
          console.error("Failed to retrieve community books:", error);
        } finally {
          setLoading(false);
        }

        return;
      }

      if (!keyword.trim() && type === "all" && category === "All Genres") {
        setBooks([]);
        return;
      }

      setLoading(true);

      try {
        let query = keyword.trim();

        if (category !== "All Genres") {
          query += ` subject:"${category.toLowerCase()}"`;
        } else if (type === "fiction") {
          query += " subject:fiction";
        } else if (type === "nonfiction") {
          query += " subject:nonfiction";
        }

        const results = await client.searchBooks(query, 12);
        setBooks(results);
      } catch (error) {
        console.error("Failed to retrieve books:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [type, category, keyword, searchIn]);

  return (
    <div className="min-h-screen bg-[#263B35] text-[#F0EBDD]">
      <header className="bg-[#354C43]">
        <Navigation />

        <div className="flex justify-center p-1">
          <Link href="/home" className="text-4xl font-serif">
            Bookshelf
          </Link>
        </div>

        <BookSearch key={keyword} keyword={keyword} />

        <div className="flex justify-center items-center gap-4 mt-4 pb-8 flex-wrap">
          <select
            value={searchIn}
            onChange={(e) => setSearchIn(e.target.value)}
            className="px-5 py-3 rounded-md border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35]"
          >
            <option value="open-library">Open Library</option>
            <option value="community">Community Books</option>
          </select>

          {searchIn === "open-library" && (
            <>
              <select
                value={type}
                onChange={(e) => {
                  setType(e.target.value);
                  setCategory("All Genres");
                }}
                className="px-5 py-3 rounded-md border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35]"
              >
                <option value="all">All Types</option>
                <option value="fiction">Fiction</option>
                <option value="nonfiction">Nonfiction</option>
              </select>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-64 px-5 py-3 rounded-md border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35]"
              >
                {type === "fiction" ? (
                  fictionGenres.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))
                ) : type === "nonfiction" ? (
                  nonfictionGenres.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))
                ) : (
                  <>
                    {fictionGenres.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}

                    {nonfictionGenres.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </>
                )}
              </select>
            </>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-5">
        {loading ? (
          <p className="text-center mt-10 text-[#B7C4AE]">Loading books...</p>
        ) : searchIn === "community" ? (
          !keyword.trim() ? (
            <p className="text-center text-[#B7C4AE] mt-10">
              Search for a community book by title or genre.
            </p>
          ) : communityBooks.length === 0 ? (
            <p className="text-center text-[#B7C4AE] mt-10">
              No community books found. Try a different search.
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
              {communityBooks.map((book) => (
                <CommunityBookCard key={book._id} book={book} />
              ))}
            </div>
          )
        ) : !keyword.trim() &&
          type === "all" &&
          category === "All Genres" ? null : books.length === 0 ? (
          <p className="text-center text-[#B7C4AE] mt-10">
            No books found. Try a different search.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
            {books.map((book) => (
              <BookCard key={book.key} book={book} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
