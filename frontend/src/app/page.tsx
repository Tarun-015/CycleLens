import Link from "next/link";

import {
  Activity,
  CalendarDays,
  HeartPulse,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HealthCard from "@/components/HealthCard";

export default function Home() {
  return (
    <main>

      <Navbar />


      {/* HERO */}

      <section className="relative overflow-hidden bg-[#FFF2F6]">

        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">

          <div>

            <div className="inline-flex rounded-full bg-pink-100 px-4 py-2 text-sm font-medium text-[#E96A9A]">
              🌸 WOMEN'S HEALTH • AWARENESS • INSIGHTS
            </div>

            <h1 className="mt-7 text-5xl font-bold leading-tight text-[#34232B] md:text-6xl">

              Understand your cycle.
              <br />

              <span className="text-[#E96A9A]">
                Understand your body.
              </span>

            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-gray-600">

              CycleLens helps you explore menstrual health,
              understand PCOS-related patterns and learn more
              about symptoms that may deserve attention.

            </p>


            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                href="/assessment"
                className="flex items-center gap-2 rounded-full bg-[#E96A9A] px-7 py-4 font-semibold text-white transition hover:bg-[#D94F85]"
              >
                Explore Your Health
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/pcos"
                className="rounded-full border border-[#E96A9A] px-7 py-4 font-semibold text-[#E96A9A]"
              >
                Learn About PCOS
              </Link>

            </div>


            <p className="mt-6 text-xs text-gray-400">
              Educational information • Pattern awareness • Not a medical diagnosis
            </p>

          </div>


          {/* HERO VISUAL */}

          <div className="relative">

            <div className="rounded-[40px] bg-white p-8 shadow-xl">

              <div className="rounded-3xl bg-[#FFF2F6] p-7">

                <p className="text-sm text-gray-500">
                  Your health journey
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  Learn. Track. Understand.
                </h2>

                <div className="mt-8 space-y-4">

                  <div className="rounded-2xl bg-white p-4">
                    🌸 Menstrual Health
                  </div>

                  <div className="rounded-2xl bg-white p-4">
                    💗 PCOS Awareness
                  </div>

                  <div className="rounded-2xl bg-white p-4">
                    🌿 Symptom Understanding
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* FEATURES */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="max-w-2xl">

          <p className="font-semibold text-[#E96A9A]">
            EXPLORE YOUR HEALTH
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Knowledge is the first step toward better health awareness.
          </h2>

        </div>


        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          <HealthCard
            icon={<CalendarDays />}
            title="Menstrual Health"
            description="Understand cycle basics, variations and common menstrual patterns."
          />

          <HealthCard
            icon={<HeartPulse />}
            title="PCOS Awareness"
            description="Explore common PCOS-related signs and why clinical evaluation matters."
          />

          <HealthCard
            icon={<Activity />}
            title="Symptom Patterns"
            description="Learn about persistent symptoms and patterns worth discussing with a professional."
          />

          <HealthCard
            icon={<ShieldCheck />}
            title="Health Insights"
            description="Future CycleLens assessments will help users explore their health patterns."
          />

        </div>

      </section>



      {/* HOW IT WORKS */}

      <section className="bg-[#34232B] px-6 py-24 text-white">

        <div className="mx-auto max-w-7xl">

          <p className="font-semibold text-pink-300">
            HOW CYCLELENS WORKS
          </p>

          <h2 className="mt-3 max-w-2xl text-4xl font-bold">
            A simple journey toward better health awareness.
          </h2>


          <div className="mt-14 grid gap-8 md:grid-cols-4">

            <div>
              <div className="text-4xl font-bold text-pink-300">
                01
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                Learn
              </h3>

              <p className="mt-3 text-gray-300">
                Explore reliable educational information.
              </p>
            </div>


            <div>
              <div className="text-4xl font-bold text-pink-300">
                02
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                Track
              </h3>

              <p className="mt-3 text-gray-300">
                Future users can record cycles and symptoms.
              </p>
            </div>


            <div>
              <div className="text-4xl font-bold text-pink-300">
                03
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                Understand
              </h3>

              <p className="mt-3 text-gray-300">
                Analyze health patterns through structured insights.
              </p>
            </div>


            <div>
              <div className="text-4xl font-bold text-pink-300">
                04
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                Discuss
              </h3>

              <p className="mt-3 text-gray-300">
                Use insights to support better health conversations.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="bg-[#FDE8F0] px-6 py-24 text-center">

        <h2 className="text-4xl font-bold">
          Start understanding your health journey.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-gray-600">
          Explore menstrual health, PCOS awareness and symptom patterns.
        </p>

        <Link
          href="/assessment"
          className="mt-8 inline-block rounded-full bg-[#E96A9A] px-8 py-4 font-semibold text-white"
        >
          Explore CycleLens
        </Link>

      </section>


      <Footer />

    </main>
  );
}