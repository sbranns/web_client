"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as client from "../../lib/client";
import axios from "axios";
import Navigation from "../components/Navigation";
import { useAccountContext } from "../context/AccountContext";

export default function Signin() {
  const { setCurrentUser } = useAccountContext();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  const signin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const user = await client.signin({ username, password });

      if (!user) {
        setError("Invalid username or password.");
        return;
      }

      setCurrentUser(user);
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

      {/* Signup Form Container */}
      <main className="max-w-7xl mx-auto px-5 py-12">
        <div className="max-w-xl pb-10 mx-auto bg-[#403A32] rounded-2xl p-8 shadow-lg min-h-[500px]">
          <form className="text-center flex flex-col gap-4" onSubmit={signin}>
            <label>
              Username
              <input
                type="text"
                placeholder="Username"
                className="w-full rounded-full pl-5 pr-14 p-3 bg-[#E8E2D3] text-[#263B35] placeholder-[#65756B] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Password"
                className="w-full rounded-full pl-5 pr-14 p-3 bg-[#E8E2D3] text-[#263B35] placeholder-[#65756B] border border-[#C9C0AE] focus:outline-none focus:border-[#C18B65]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <button
              type="submit"
              className="bg-[#263B35] border border-[#52695E] text-[#F0EBDD] rounded-full py-3 hover:bg-[#354C43]"
            >
              Submit
            </button>
          </form>
          {error && <p className="text-red-300 text-sm">{error}</p>}
        </div>
      </main>
    </div>
  );
}
