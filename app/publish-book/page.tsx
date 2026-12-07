"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navigation from "../components/Navigation";
import { useAccountContext } from "../context/AccountContext";
import * as client from "../../lib/client";

export default function PublishBook() {
  const { currentUser } = useAccountContext();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [genre, setGenre] = useState("");
  const [coverImage, setCoverImage] = useState("");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!currentUser || currentUser.role !== "author") {
    return (
      <div className="min-h-screen bg-[#263B35] text-[#F0EBDD]">
        <Navigation />
        <main className="max-w-3xl mx-auto px-5 py-16 text-center">
          <h1 className="text-2xl font-serif mb-4">Access Denied</h1>
          <p className="text-[#B7C4AE]">
            You must be an author to publish a book.
          </p>
          <Link
            href="/profile"
            className="inline-block mt-6 text-[#C18B65] hover:text-[#E0A77D] hover:underline"
          >
            Return to Profile
          </Link>
        </main>
      </div>
    );
  }

  const publishBook = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await client.createCommunityBook({
        title,
        description,
        genre,
        coverImage,
      });

      router.push("/profile");
    } catch (err) {
      console.error("Failed to publish book:", err);
      setError("Something went wrong while publishing your book.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#263B35] text-[#F0EBDD]">
      <Navigation />

      <main className="max-w-3xl mx-auto px-5 py-12">
        <div className="bg-[#403A32] rounded-2xl p-8 shadow-lg border border-[#52695E]">
          <h1 className="text-3xl font-serif mb-2">Publish a Book</h1>
          <p className="text-[#B7C4AE] mb-8">
            Share your work with the Bookshelf community.
          </p>

          <form onSubmit={publishBook} className="flex flex-col gap-6">
            <label className="flex flex-col gap-2">
              Book Title
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your book title"
                className="rounded-lg p-3 bg-[#E8E2D3] text-[#263B35] placeholder:text-[#65756B] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
                required
              />
            </label>

            <label className="flex flex-col gap-2">
              Description
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write a description of your book..."
                rows={6}
                className="rounded-lg p-3 bg-[#E8E2D3] text-[#263B35] placeholder:text-[#65756B] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
                required
              />
            </label>

            <label className="flex flex-col gap-2">
              Genre
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="rounded-lg p-3 bg-[#E8E2D3] text-[#263B35] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
                required
              >
                <option value="">Select a genre</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Science Fiction">Science Fiction</option>
                <option value="Mystery">Mystery</option>
                <option value="Thriller">Thriller</option>
                <option value="Romance">Romance</option>
                <option value="Horror">Horror</option>
                <option value="Historical Fiction">Historical Fiction</option>
                <option value="Literary Fiction">Literary Fiction</option>
                <option value="Nonfiction">Nonfiction</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label className="flex flex-col gap-2">
              Cover Image URL
              <input
                type="url"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://example.com/book-cover.jpg"
                className="rounded-lg p-3 bg-[#E8E2D3] text-[#263B35] placeholder:text-[#65756B] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
              />
              <span className="text-xs text-[#B7C4AE]">
                Provide a URL for your book cover (optional).
              </span>
            </label>

            {error && <p className="text-red-300">{error}</p>}

            <div className="flex justify-end gap-4 pt-4">
              <Link
                href="/profile"
                className="px-6 py-3 rounded-lg border border-[#B7C4AE] text-[#F0EBDD] hover:bg-[#51483D]"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 rounded-lg bg-[#263B35] border border-[#52695E] text-[#F0EBDD] font-semibold hover:bg-[#354C43] disabled:opacity-50"
              >
                {submitting ? "Publishing..." : "Publish Book"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
