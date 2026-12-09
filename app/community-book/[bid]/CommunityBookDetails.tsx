import { CommunityBook } from "../../types/communityBooks";
import { User } from "../../types/user";
import { Review } from "../../types/review";
import * as client from "../../../lib/client";
import Link from "next/link";
import FavoriteButton from "@/app/components/FavoriteButton";
import BookReviews from "../../components/BookReviews";

export default async function CommunityBookDetails({
  params,
}: {
  params: Promise<{ bid: string }>;
}) {
  const { bid } = await params;

  // load different book info
  const book: CommunityBook = await client.findCommunityBookById(bid);
  const author: User = await client.findUserById(book.authorId);
  const reviews: Review[] = await client.findReviewsByBookId(bid, "community");

  const coverUrl = book.coverImage || "/images/no-cover.png";

  // check if author user displays their full name and use it
  const authorName =
    author.showName && (author.firstName || author.lastName)
      ? `${author.firstName || ""} ${author.lastName || ""}`.trim()
      : author.username;

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-5 py-12">
      <div className="max-w-5xl mx-auto bg-[#403A32] rounded-2xl p-8 shadow-lg">
        <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
          <div className="shrink-0">
            {/* cover */}
            <img
              src={coverUrl}
              alt={book.title}
              className="w-56 h-auto rounded-lg shadow-xl"
            />
          </div>

          {/* book details/info */}
          <div className="flex flex-col gap-4 text-[#F0EBDD] flex-1 min-w-0">
            <div className="flex items-center justify-between gap-4">
              {/* title */}
              <div className="flex items-center gap-3 min-w-0">
                <h1 className="text-4xl font-serif">{book.title}</h1>

                <span className="text-sm text-[#C18B65] font-semibold whitespace-nowrap">
                  Community Book
                </span>
              </div>
              {/* favorite button */}
              <div className="shrink-0">
                <FavoriteButton
                  bookKey={book._id}
                  bookTitle={book.title}
                  bookCoverId={null}
                  bookCoverUrl={book.coverImage || ""}
                  bookAuthor={authorName}
                  bookType="community"
                />
              </div>
            </div>
            {/* author, date. description */}
            <Link
              href={`/profile/${author._id}`}
              className="text-lg text-[#B7C4AE] hover:text-[#C18B65] transition-colors"
            >
              By {authorName}
            </Link>

            <p className="text-sm text-[#B7C4AE]">Genre: {book.genre}</p>

            <p className="text-sm text-[#B7C4AE]">
              Publication Date: {book.datePublished}
            </p>

            <div className="border-t border-[#65756B] pt-4">
              <h2 className="text-xl font-serif mb-2">Description</h2>
              <p className="leading-relaxed whitespace-pre-line">
                {book.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* review form and reviews */}
      <BookReviews
        bid={bid}
        author={authorName}
        title={book.title}
        coverId={null}
        coverUrl={coverUrl}
        reviews={reviews}
        bookType="community"
      />
    </div>
  );
}
