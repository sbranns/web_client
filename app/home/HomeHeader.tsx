import Link from "next/link";
import BookSearch from "../components/BookSearch";
import Navigation from "../components/Navigation";

export default function HomeHeader() {
  return (
    <header className="bg-[#354C43]">
      <Navigation />

      <div className="flex flex-col items-center p-5">
        <Link href="/home" className="text-6xl font-serif">
          Bookshelf
        </Link>

        <p className="text-2xl font-serif">A site for bookworms.</p>
      </div>

      <BookSearch />

      <p className="p-5 text-center text-sm my-2 text-[#B7C4AE]">— OR —</p>

      <div className="flex justify-center mt-2 pb-8">
        <Link
          href="/search"
          className="px-7 py-3 rounded-md border border-[#B7C4AE] text-[#F0EBDD] hover:bg-[#456054] transition-colors"
        >
          Browse All Books
        </Link>
      </div>
    </header>
  );
}
