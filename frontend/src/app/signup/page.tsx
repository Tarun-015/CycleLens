
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { signupUser } from "@/lib/api";

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      await signupUser({
        full_name: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
      });

      setSuccess(true);
      setPassword("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <Navbar />

      <section className="flex min-h-[70vh] items-center justify-center px-6 py-16">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm md:p-10">
          <p className="font-semibold text-[#E96A9A]">JOIN CYCLELENS</p>

          <h1 className="mt-3 text-3xl font-bold">
            Start your health journey.
          </h1>

          {success ? (
            <div className="mt-8 space-y-5">
              <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                <p className="font-semibold text-green-800">
                  Account created successfully!
                </p>
                <p className="mt-2 text-sm text-green-700">
                  Your CycleLens account has been registered. You can now log
                  in using your email and password.
                </p>
              </div>

              <Link
                href="/login"
                className="block w-full rounded-full bg-[#E96A9A] py-3 text-center font-semibold text-white"
              >
                Continue to Login
              </Link>

              <button
                type="button"
                onClick={() => {
                  setSuccess(false);
                  setFullName("");
                  setEmail("");
                }}
                className="w-full text-sm text-gray-500 underline"
              >
                Register another account
              </button>
            </div>
          ) : (
            <form onSubmit={handleSignup} className="mt-8 space-y-5">
              <input
                type="text"
                placeholder="Full name"
                required
                minLength={2}
                maxLength={120}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-pink-100 px-4 py-3"
              />

              <input
                type="email"
                placeholder="Email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-pink-100 px-4 py-3"
              />

              <input
                type="password"
                placeholder="Create password (minimum 8 characters)"
                required
                minLength={8}
                maxLength={72}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-pink-100 px-4 py-3"
              />

              {error && (
                <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#E96A9A] py-3 font-semibold text-white disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>
          )}

          <p className="mt-7 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[#E96A9A]">
              Log in
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
