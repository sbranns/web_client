"use client";

import { useAccountContext } from "../context/AccountContext";
import HomeHeader from "./HomeHeader";
import PopularBooks from "./PopularBooks";
import RecentReviews from "./RecentReviews";
import FollowersReviews from "./FollowersReviews";
import FollowersFavorites from "./FollowersFavorites";
import RecentCommunityBooks from "./RecentCommunityBooks";

export default function Home() {
  const { currentUser } = useAccountContext();

  return (
    <div id="top" className="flex flex-col min-h-screen pb-10">
      <HomeHeader />

      <div className="w-full max-w-7xl mx-auto mt-14 px-5">
        <PopularBooks />

        <RecentCommunityBooks />

        {currentUser && (
          <>
            <FollowersReviews />
            <FollowersFavorites />
          </>
        )}

        <RecentReviews />
      </div>
    </div>
  );
}
