import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFF8FA] text-[#3A2430]">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 bg-white">

        <h1 className="text-2xl font-bold text-[#E96A9A]">
          CycleLens
        </h1>

        <div className="flex gap-6">
          <Link href="/about">About</Link>
          <Link href="/pcos">PCOS</Link>
          <Link href="/menstrual-health">
            Menstrual Health
          </Link>
          <Link href="/assessment">
            Assessment
          </Link>
        </div>

      </nav>


      {/* Hero */}
      <section className="max-w-6xl mx-auto px-8 py-24">

        <div className="max-w-3xl">

          <span className="text-[#E96A9A] font-medium">
            WOMEN'S HEALTH • AWARENESS • INSIGHTS
          </span>

          <h2 className="text-6xl font-bold mt-6 leading-tight">
            Understand your cycle.
            <br />
            Understand your body.
          </h2>

          <p className="text-xl mt-6 text-gray-600 leading-relaxed">
            CycleLens is a women's health platform designed
            to help you understand menstrual patterns,
            PCOS-related symptoms and your overall
            reproductive health journey.
          </p>

          <div className="flex gap-4 mt-10">

            <Link
              href="/menstrual-health"
              className="bg-[#E96A9A] text-white px-7 py-4 rounded-full"
            >
              Explore Your Health
            </Link>

            <Link
              href="/pcos"
              className="border border-[#E96A9A] text-[#E96A9A] px-7 py-4 rounded-full"
            >
              Learn About PCOS
            </Link>

          </div>

        </div>

      </section>


      {/* Health Topics */}

      <section className="max-w-6xl mx-auto px-8 pb-24">

        <h3 className="text-3xl font-bold mb-10">
          Explore Women's Health
        </h3>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-3xl p-8 shadow-sm">

            <div className="text-4xl mb-4">
              🌸
            </div>

            <h4 className="text-xl font-bold">
              Menstrual Health
            </h4>

            <p className="mt-3 text-gray-600">
              Learn how menstrual cycles work and
              understand common variations.
            </p>

          </div>


          <div className="bg-white rounded-3xl p-8 shadow-sm">

            <div className="text-4xl mb-4">
              💗
            </div>

            <h4 className="text-xl font-bold">
              PCOS Awareness
            </h4>

            <p className="mt-3 text-gray-600">
              Understand PCOS-related symptoms and
              when persistent patterns may deserve
              professional attention.
            </p>

          </div>


          <div className="bg-white rounded-3xl p-8 shadow-sm">

            <div className="text-4xl mb-4">
              🌿
            </div>

            <h4 className="text-xl font-bold">
              Your Health Journey
            </h4>

            <p className="mt-3 text-gray-600">
              Track patterns and build a better
              understanding of your health.
            </p>

          </div>

        </div>

      </section>


      {/* Disclaimer */}

      <section className="bg-[#FCE4EC] px-8 py-10 text-center">

        <p className="max-w-3xl mx-auto text-sm text-gray-600">
          CycleLens provides educational and pattern-based
          information. It does not provide a medical diagnosis
          and should not replace professional medical advice.
        </p>

      </section>

    </main>
  );
}