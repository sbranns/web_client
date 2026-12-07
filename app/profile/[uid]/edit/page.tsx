"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import * as client from "../../../../lib/client";
import axios from "axios";
import Navigation from "../../../components/Navigation";
import { useAccountContext } from "../../../context/AccountContext";
import { User } from "../../../../app/types/user";

const availableGenres = [
  "Fantasy",
  "Science Fiction",
  "Romance",
  "Mystery",
  "Thriller",
  "Horror",
  "Historical Fiction",
  "Literary Fiction",
  "Adventure",
  "Young Adult",
  "Non-Fiction",
];

export default function EditOtherProfile() {
  const { uid } = useParams<{ uid: string }>();
  const { currentUser } = useAccountContext();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showName, setShowName] = useState(false);
  const [bio, setBio] = useState("");
  const [genres, setGenres] = useState<string[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUser() {
      if (!currentUser) {
        router.replace("/login");
        return;
      }

      if (currentUser.role !== "admin") {
        router.replace("/home");
        return;
      }

      try {
        const data = await client.findUserById(uid);

        if (!data) {
          router.replace("/home");
          return;
        }

        setUser(data);
        setEmail(data.email || "");
        setPhone(data.phone || "");
        setFirstName(data.firstName || "");
        setLastName(data.lastName || "");
        setShowName(data.showName || false);
        setBio(data.bio || "");
        setGenres(data.role === "author" ? data.genres || [] : []);
      } catch (error) {
        console.error("Failed to fetch user:", error);
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, [uid, currentUser, router]);

  const update = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!currentUser || currentUser.role !== "admin" || !user) {
      return;
    }

    try {
      await client.updateProfile(user._id, {
        email,
        phone,
        firstName,
        lastName,
        bio,
        showName,
        ...(user.role === "author" && { genres }),
      });

      router.push(`/profile/${user._id}`);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message || "Something went wrong.");
      } else {
        setError("Something went wrong.");
      }
    }
  };

  if (loading) {
    return <p className="p-10 text-[#B7C4AE]">Loading profile...</p>;
  }

  if (!user) {
    return <p className="p-10 text-[#B7C4AE]">User not found.</p>;
  }

  return (
    <div className="min-h-screen bg-[#263B35] text-[#F0EBDD]">
      <header className="bg-[#354C43] pb-5">
        <Navigation />

        <div className="flex justify-center p-1">
          <Link href="/home" className="text-4xl font-serif">
            Bookshelf
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 py-12">
        <div className="max-w-xl pb-10 mx-auto bg-[#403A32] rounded-2xl p-8 shadow-lg min-h-[500px]">
          <h1 className="text-center text-xl font-serif p-2 pb-6">
            Edit {user.username}'s Profile
          </h1>

          <form className="text-center flex flex-col gap-4" onSubmit={update}>
            <label>
              Username
              <input
                type="text"
                className="w-full rounded-full pl-5 pr-14 p-3 bg-[#E8E2D3] text-[#263B35] border border-[#C9C0AE] disabled:opacity-70"
                value={user.username}
                readOnly
                disabled
              />
            </label>

            <label>
              Email
              <input
                type="email"
                className="w-full rounded-full pl-5 pr-14 p-3 bg-[#E8E2D3] text-[#263B35] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                className="w-full rounded-full pl-5 pr-14 p-3 bg-[#E8E2D3] text-[#263B35] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>

            <label>
              First Name
              <input
                type="text"
                className="w-full rounded-full pl-5 pr-14 p-3 bg-[#E8E2D3] text-[#263B35] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </label>

            <label>
              Last Name
              <input
                type="text"
                className="w-full rounded-full pl-5 pr-14 p-3 bg-[#E8E2D3] text-[#263B35] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </label>

            <label className="flex items-center justify-center gap-5">
              Display full name on profile?
              <input
                type="checkbox"
                className="rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] accent-[#C18B65]"
                checked={showName}
                onChange={(e) => setShowName(e.target.checked)}
              />
            </label>

            <label>
              Bio
              <textarea
                className="w-full rounded-xl pl-5 pr-14 p-3 bg-[#E8E2D3] text-[#263B35] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
                value={bio}
                rows={5}
                onChange={(e) => setBio(e.target.value)}
              />
            </label>

            {user.role === "author" && (
              <div className="flex flex-col gap-3">
                <p className="font-semibold">Author Genres</p>

                <div className="grid grid-cols-2 gap-3 text-left">
                  {availableGenres.map((genre) => (
                    <label key={genre} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={genres.includes(genre)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setGenres([...genres, genre]);
                          } else {
                            setGenres(genres.filter((g) => g !== genre));
                          }
                        }}
                        className="accent-[#C18B65]"
                      />
                      {genre}
                    </label>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              className="bg-[#263B35] border border-[#52695E] text-[#F0EBDD] rounded-full py-3 hover:bg-[#354C43]"
            >
              Save Changes
            </button>
          </form>

          {error && <p className="text-red-300 text-sm mt-4">{error}</p>}
        </div>
      </div>
    </div>
  );
}
