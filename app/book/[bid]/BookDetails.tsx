import { Book } from "../../types/book";
import { Review } from "../../types/review";
import * as client from "../../../lib/client";
import BookReviews from "@/app/components/BookReviews";
import FavoriteButton from "@/app/components/FavoriteButton";

export default async function BookDetails({
  params,
}: {
  params: Promise<{ bid: string }>;
}) {
  const { bid } = await params;

  // load book and reviews
  const book: Book = await client.findBookById(bid);
  const reviews: Review[] = await client.findReviewsByBookId(bid);

  // try to find author
  const authorKey = book.authors?.[0]?.author?.key;
  const author = authorKey ? await client.getAuthorById(authorKey) : null;

  const authorName =
    author?.name ?? book.author_name?.join(", ") ?? "Unknown author";

  // check if description is in object or just string
  const description =
    typeof book.description === "string"
      ? book.description
      : book.description?.value || "No description available.";

  const coverId = book.covers?.[0];

  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : "/images/no-cover.png";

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

          <div className="flex flex-col gap-4 text-[#F0EBDD]">
            <div className="flex items-center justify-between gap-4">
              {/* title */}
              <h1 className="text-4xl font-serif">{book.title}</h1>
              {/* favorite button */}
              <FavoriteButton
                bookKey={book.key}
                bookTitle={book.title}
                bookCoverId={coverId ?? null}
                bookAuthor={authorName}
              />
            </div>
            {/* author, date, description */}
            <p className="text-lg text-[#B7C4AE]">By {authorName}</p>

            <p className="text-sm text-[#B7C4AE]">
              Publication Date:{" "}
              {book.first_publish_date || book.first_publish_year || "Unknown"}
            </p>

            <div className="border-t border-[#65756B] pt-4">
              <h2 className="text-xl font-serif mb-2">Description</h2>
              <p className="leading-relaxed">{description}</p>
            </div>
          </div>
        </div>
      </div>
      {/* review form and reviews */}
      <BookReviews
        bid={bid}
        author={authorName}
        title={book.title}
        coverId={coverId ?? null}
        reviews={reviews}
      />
    </div>
  );
}
