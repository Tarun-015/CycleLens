
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getCurrentUser, type UserResponse } from "@/lib/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<UserResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadUser() {
      const token = localStorage.getItem("cyclelens_token");

      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        const currentUser = await getCurrentUser(token);
        if (active) setUser(currentUser);
      } catch {
        localStorage.removeItem("cyclelens_token");
        if (active) {
          setError("Your session has expired. Please log in again.");
          router.replace("/login");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadUser();

    return () => {
      active = false;
    };
  }, [router]);

  function handleLogout() {
    localStorage.removeItem("cyclelens_token");
    router.replace("/login");
  }

  return (
    <main className="min-h-screen bg-[#FFF8FB]">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 py-12">
        {loading ? (
          <div className="py-20 text-center">
            <p className="text-gray-600">Loading your dashboard...</p>
          </div>
        ) : user ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#E96A9A]">
                  CYCLELENS DASHBOARD
                </p>
                <h1 className="mt-2 text-3xl font-bold text-gray-900">
                  Welcome, {user.full_name}!
                </h1>
                <p className="mt-2 text-gray-600">
                  Your personal women's wellness space.
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="rounded-full border border-pink-200 px-5 py-2 font-semibold text-[#D95789] hover:bg-pink-50"
              >
                Log out
              </button>
            </div>

            <div className="mt-10 rounded-3xl bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                Your account
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-pink-50 p-4">
                  <p className="text-sm text-gray-500">Full name</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {user.full_name}
                  </p>
                </div>
                <div className="rounded-xl bg-pink-50 p-4">
                  <p className="text-sm text-gray-500">Email address</p>
                  <p className="mt-1 break-all font-semibold text-gray-900">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            <h2 className="mt-10 text-2xl font-bold text-gray-900">
              Explore CycleLens
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                href="/menstrual-health"
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-[#D95789]">
                  Menstrual Health
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Understand cycle health and menstrual wellness.
                </p>
                <p className="mt-4 font-semibold text-[#D95789]">
                  Explore →
                </p>
              </Link>

              <Link
                href="/pcos"
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-[#D95789]">
                  PCOS Awareness
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Learn about PCOS symptoms and available information.
                </p>
                <p className="mt-4 font-semibold text-[#D95789]">
                  Explore →
                </p>
              </Link>

              <Link
                href="/symptoms"
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-[#D95789]">
                  Symptoms
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Explore common symptoms and wellness information.
                </p>
                <p className="mt-4 font-semibold text-[#D95789]">
                  Explore →
                </p>
              </Link>

              <Link
                href="/assessment"
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-[#D95789]">
                  Health Assessment
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Explore the CycleLens wellness assessment.
                </p>
                <p className="mt-4 font-semibold text-[#D95789]">
                  Get Started →
                </p>
              </Link>

              <Link
                href="/about"
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-[#D95789]">
                  About CycleLens
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Understand our platform and its purpose.
                </p>
                <p className="mt-4 font-semibold text-[#D95789]">
                  Learn More →
                </p>
              </Link>
            </div>

            <p className="mt-8 rounded-xl border border-pink-100 bg-white p-4 text-sm text-gray-500">
              CycleLens provides educational and wellness information. It
              does not diagnose medical conditions or replace professional
              medical advice.
            </p>
          </>
        ) : (
          <p className="py-20 text-center text-gray-600">
            {error || "Unable to load your dashboard."}
          </p>
        )}
      </section>

      <Footer />
    </main>
  );
}
