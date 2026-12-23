"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { loginUser } from "@/lib/api";

// useSearchParams() must sit inside <Suspense>, or the production build fails.
function RegisteredNotice() {
  const searchParams = useSearchParams();

  if (searchParams.get("registered") !== "1") return null;

  return (
    <p className="mt-4 text-sm text-green-700">
      Account created successfully. Please log in.
    </p>
  );
}

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await loginUser(email.trim().toLowerCase(), password);

      // Demo implementation. Production should use secure HttpOnly cookies.
      localStorage.setItem("cyclelens_token", result.access_token);

      router.push("/app");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <Navbar />

      <section className="flex min-h-[70vh] items-center justify-center bg-[#FFF8FA] px-6 py-16">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm md:p-10">
          <p className="font-semibold text-[#E96A9A]">WELCOME BACK</p>

          <h1 className="mt-3 text-3xl font-bold">
            Log in to CycleLens
          </h1>

          <p className="mt-3 text-gray-500">
            Access your health tracking dashboard.
          </p>

          <Suspense fallback={null}>
            <RegisteredNotice />
          </Suspense>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl border border-pink-100 px-4 py-3"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-pink-100 px-4 py-3"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#E96A9A] py-3 font-semibold text-white disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link href="/signup" className="font-semibold text-[#E96A9A]">
              Create one
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}