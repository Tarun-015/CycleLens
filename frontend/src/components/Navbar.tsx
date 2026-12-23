import Link from "next/link";
import { Heart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-pink-100 bg-white/90 backdrop-blur">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}

        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-[#E96A9A]"
        >
          <div className="rounded-full bg-pink-100 p-2">
            <Heart size={18} fill="currentColor" />
          </div>

          CycleLens
        </Link>


        {/* Navigation */}

        <div className="hidden items-center gap-7 md:flex">

          <Link
            href="/"
            className="text-sm font-medium hover:text-[#E96A9A]"
          >
            Home
          </Link>

          <Link
            href="/menstrual-health"
            className="text-sm font-medium hover:text-[#E96A9A]"
          >
            Menstrual Health
          </Link>

          <Link
            href="/pcos"
            className="text-sm font-medium hover:text-[#E96A9A]"
          >
            PCOS
          </Link>

          <Link
            href="/symptoms"
            className="text-sm font-medium hover:text-[#E96A9A]"
          >
            Symptoms
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium hover:text-[#E96A9A]"
          >
            About
          </Link>

        </div>


        {/* Actions */}

        <div className="flex items-center gap-3">

          <Link
            href="/login"
            className="hidden px-4 py-2 text-sm font-medium md:block"
          >
            Log in
          </Link>

          <Link
            href="/assessment"
            className="rounded-full bg-[#E96A9A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#D94F85]"
          >
            Get Started
          </Link>

        </div>

      </div>

    </nav>
  );
}