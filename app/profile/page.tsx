"use client";

import Link from "next/link";
import ProfileInfo from "./ProfileInfo";
import { useEffect } from "react";
import Navigation from "@/app/components/Navigation";
import { useAccountContext } from "../context/AccountContext";
import { useRouter } from "next/navigation";

export default function Profile() {
  const { currentUser } = useAccountContext();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) {
      router.replace("/login");
    }
  }, [currentUser, router]);

  if (!currentUser) {
    return null;
  }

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

      <ProfileInfo />
    </div>
  );
}
