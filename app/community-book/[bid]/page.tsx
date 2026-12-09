import { Suspense } from "react";
import CommunityBookDetails from "./CommunityBookDetails";
import Link from "next/link";
import BookSearch from "@/app/components/BookSearch";
import Navigation from "@/app/components/Navigation";

export default function CommunityBookPage({
  params,
}: {
  params: Promise<{ bid: string }>;
}) {
  return (
    <div>
      <header className="bg-[#354C43] pb-5">
        {/* top navigation links */}
        <Navigation />
        {/* logo */}
        <div className="flex justify-center p-1">
          <Link href="/home" className="text-4xl font-serif text-[#F0EBDD]">
            Bookshelf
          </Link>
        </div>
        {/* search component */}
        <BookSearch />
      </header>
      {/* main book page */}
      <Suspense fallback={<p className="text-[#B7C4AE]">Loading book...</p>}>
        <CommunityBookDetails params={params} />
      </Suspense>
    </div>
  );
}
