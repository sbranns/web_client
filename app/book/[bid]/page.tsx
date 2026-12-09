import { Suspense } from "react";
import BookDetails from "./BookDetails";
import Link from "next/link";
import BookSearch from "@/app/components/BookSearch";
import Navigation from "@/app/components/Navigation";

export default function BookPage({
  params,
}: {
  params: Promise<{ bid: string }>;
}) {
  return (
    <div>
      <header className="bg-[#354C43] pb-5">
        {/* top navigation links */}
        <Navigation />
        <div className="flex justify-center p-1">
          {/* logo */}
          <Link href="/home" className="text-4xl font-serif text-[#F0EBDD]">
            Bookshelf
          </Link>
        </div>
        {/* search bar */}
        <BookSearch />
      </header>
      {/* main book page */}
      <Suspense fallback={<p className="text-[#B7C4AE]">Loading book...</p>}>
        <BookDetails params={params} />
      </Suspense>
    </div>
  );
}
