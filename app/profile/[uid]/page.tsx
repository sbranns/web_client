import Link from "next/link";
import ProfileInfo from "./ProfileInfo";
import { Suspense } from "react";
import Navigation from "@/app/components/Navigation";

export default function Profile() {
  return (
    <div className="min-h-screen bg-[#263B35] text-[#F0EBDD]">
      <header className="bg-[#354C43] pb-6">
        <Navigation />

        <div className="flex justify-center p-1">
          <Link href="/home" className="text-4xl font-serif">
            Bookshelf
          </Link>
        </div>
      </header>
      <Suspense
        fallback={
          <p className="text-[#B7C4AE]">Failed to load user information.</p>
        }
      >
        <ProfileInfo />
      </Suspense>
    </div>
  );
}
