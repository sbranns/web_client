"use client";

import { useParams } from "next/navigation";
import FollowList from "../../../components/FollowList";

export default function FollowersPage() {
  const { uid } = useParams<{ uid: string }>();

  return <FollowList uid={uid} type="followers" />;
}
