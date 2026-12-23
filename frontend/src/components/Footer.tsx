import Link from "next/link";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-pink-100 bg-white">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">

        <div>

          <div className="flex items-center gap-2 text-xl font-bold text-[#E96A9A]">
            <Heart size={20} fill="currentColor" />
            CycleLens
          </div>

          <p className="mt-4 max-w-sm text-sm leading-6 text-gray-500">
            A women's health platform designed to help users
            understand menstrual patterns, PCOS awareness,
            symptoms and health information.
          </p>

        </div>


        <div>

          <h3 className="font-semibold">
            Explore
          </h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-gray-500">

            <Link href="/menstrual-health">
              Menstrual Health
            </Link>

            <Link href="/pcos">
              PCOS Awareness
            </Link>

            <Link href="/symptoms">
              Symptoms
            </Link>

            <Link href="/assessment">
              Assessment
            </Link>

          </div>

        </div>


        <div>

          <h3 className="font-semibold">
            Important
          </h3>

          <p className="mt-4 text-sm leading-6 text-gray-500">
            CycleLens provides educational and pattern-based
            information. It is not a medical diagnosis and does
            not replace consultation with a qualified healthcare
            professional.
          </p>

        </div>

      </div>


      <div className="border-t border-pink-100 py-6 text-center text-xs text-gray-400">
        © 2026 CycleLens. Built for women's health awareness.
      </div>

    </footer>
  );
}