"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as client from "../../lib/client";
import axios from "axios";
import Navigation from "../components/Navigation";
import { useAccountContext } from "../context/AccountContext";
import { UserRole } from "../types/baseUser";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<UserRole>("critic");
  const router = useRouter();
  const [error, setError] = useState("");
  const { setCurrentUser } = useAccountContext();

  const signup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const profileImage = "/images/default_profile.png";
      await client.signup({
        username,
        password,
        email,
        phone,
        profileImage,
        role,
      });
      setCurrentUser(null);
      router.push("/login");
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
          <form className="text-center flex flex-col gap-4" onSubmit={signup}>
            <label>
              Username
              <input
                type="text"
                placeholder="Username"
                className="w-full rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35] placeholder:text-[#65756B] focus:outline-none focus:border-[#C18B65]"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                placeholder="user@email.com"
                className="w-full rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35] placeholder:text-[#65756B] focus:outline-none focus:border-[#C18B65]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                className="w-full rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35] placeholder:text-[#65756B] focus:outline-none focus:border-[#C18B65]"
                placeholder="###-###-####"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Password"
                className="w-full rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35] placeholder:text-[#65756B] focus:outline-none focus:border-[#C18B65]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <label>
              Confirm Password
              <input
                type="password"
                placeholder="Confirm password"
                className="w-full rounded-full pl-5 pr-14 p-3 border border-[#C9C0AE] bg-[#E8E2D3] text-[#263B35] placeholder:text-[#65756B] focus:outline-none focus:border-[#C18B65]"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </label>

            <div className="flex flex-col gap-3 w-fit mx-auto">
              <label className="font-semibold text-lg text-center">Roles</label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="critic"
                  className="accent-[#C18B65]"
                  checked={role === "critic"}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                />
                <span>
                  <strong>Critic:</strong> Can favorite books and write reviews.
                </span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="author"
                  className="accent-[#C18B65]"
                  checked={role === "author"}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                />
                <span>
                  <strong>Author:</strong> Can favorite/review books and create
                  book pages.
                </span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="admin"
                  className="accent-[#C18B65]"
                  checked={role === "admin"}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                />
                <span>
                  <strong>Admin:</strong> Has power over all content.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="bg-[#263B35] border border-[#52695E] text-[#F0EBDD] rounded-full py-3 hover:bg-[#354C43]"
            >
              Submit
            </button>
          </form>
          {error && <p className="text-red-300 text-sm">{error}</p>}
        </div>
      </div>
    </div>
  );
}
