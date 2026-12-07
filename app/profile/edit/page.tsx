"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import * as client from "../../../lib/client";
import axios from "axios";
import Navigation from "../../components/Navigation";
import { useAccountContext } from "../../context/AccountContext";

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

export default function EditProfile() {
  const { currentUser, setCurrentUser } = useAccountContext();

  const [email, setEmail] = useState(currentUser?.email || "");
  const [phone, setPhone] = useState(currentUser?.phone || "");
  const [firstName, setFirstName] = useState(currentUser?.firstName || "");
  const [lastName, setLastName] = useState(currentUser?.lastName || "");
  const [showName, setShowName] = useState(currentUser?.showName || false);
  const [bio, setBio] = useState(currentUser?.bio || "");
  const [genres, setGenres] = useState<string[]>(
    currentUser?.role === "author" ? currentUser.genres || [] : [],
  );

  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    if (!currentUser) {
      router.replace("/login");
      return;
    }
  }, [currentUser, router]);

  const update = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    try {
      const updatedUser = await client.updateProfile(String(currentUser._id), {
        email,
        firstName,
        lastName,
        phone,
        bio,
        showName,
        ...(currentUser.role === "author" && { genres }),
      });
      setCurrentUser(updatedUser);
      router.push("/profile");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message || "Something went wrong.");
      } else {
        setError("Something went wrong.");
      }
    }
  };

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
            Edit Your Profile
          </h1>
          <form className="text-center flex flex-col gap-4" onSubmit={update}>
            <label>
              Username
              <input
                type="text"
                className="w-full rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35]"
                value={currentUser?.username || ""}
                readOnly
                disabled
              />
            </label>

            <label>
              Email
              <input
                type="email"
                className="w-full rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35] focus:outline-none focus:border-[#C18B65]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                className="w-full rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35] focus:outline-none focus:border-[#C18B65]"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>

            <label>
              First Name
              <input
                type="text"
                className="w-full rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35] focus:outline-none focus:border-[#C18B65]"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </label>

            <label>
              Last Name
              <input
                type="text"
                className="w-full rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35] focus:outline-none focus:border-[#C18B65]"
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
                className="w-full rounded-xl pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35] focus:outline-none focus:border-[#C18B65]"
                value={bio}
                rows={5}
                onChange={(e) => setBio(e.target.value)}
              />
            </label>

            {currentUser?.role === "author" && (
              <div className="flex flex-col gap-3">
                <p className="font-semibold">Your Genres</p>

                <div className="grid grid-cols-2 gap-3 text-left">
                  {availableGenres.map((genre) => (
                    <label key={genre} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="accent-[#C18B65]"
                        checked={genres.includes(genre)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setGenres([...genres, genre]);
                          } else {
                            setGenres(genres.filter((g) => g !== genre));
                          }
                        }}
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
          {error && <p className="text-red-300 text-sm">{error}</p>}
        </div>
      </div>
    </div>
  );
}
