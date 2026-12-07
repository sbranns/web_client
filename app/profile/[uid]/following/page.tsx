"use client";

import { useParams } from "next/navigation";
import FollowList from "../../../components/FollowList";

export default function FollowingPage() {
  const { uid } = useParams<{ uid: string }>();

  return <FollowList uid={uid} type="following" />;
}
