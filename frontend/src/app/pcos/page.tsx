import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PCOSPage() {
  return (
    <main>

      <Navbar />

      <section className="bg-[#FFF2F6] px-6 py-24">

        <div className="mx-auto max-w-5xl">

          <p className="font-semibold text-[#E96A9A]">
            PCOS AWARENESS
          </p>

          <h1 className="mt-4 text-5xl font-bold">
            Understanding PCOS-related patterns.
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            PCOS is a complex condition and cannot be determined from
            one symptom or a single digital prediction. Clinical
            evaluation uses established medical criteria.
          </p>

        </div>

      </section>


      <section className="mx-auto max-w-6xl px-6 py-20">

        <h2 className="text-3xl font-bold">
          Patterns often discussed in PCOS awareness
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          <div className="rounded-3xl border border-pink-100 bg-white p-8">
            <h3 className="text-xl font-bold">
              Cycle Irregularity
            </h3>

            <p className="mt-4 text-gray-600">
              Persistent irregular or widely varying menstrual patterns
              can be one factor considered during clinical evaluation.
            </p>
          </div>


          <div className="rounded-3xl border border-pink-100 bg-white p-8">
            <h3 className="text-xl font-bold">
              Acne & Skin Changes
            </h3>

            <p className="mt-4 text-gray-600">
              Persistent acne can be associated with many factors and
              should be interpreted within a broader health context.
            </p>
          </div>


          <div className="rounded-3xl border border-pink-100 bg-white p-8">
            <h3 className="text-xl font-bold">
              Excess Hair Growth
            </h3>

            <p className="mt-4 text-gray-600">
              Unusual hair growth patterns may be relevant when
              discussing hormonal health with a clinician.
            </p>
          </div>


          <div className="rounded-3xl border border-pink-100 bg-white p-8">
            <h3 className="text-xl font-bold">
              Hair Changes
            </h3>

            <p className="mt-4 text-gray-600">
              Hair thinning or changes can have multiple causes and
              should not independently be interpreted as a diagnosis.
            </p>
          </div>

        </div>


        <div className="mt-16 rounded-3xl bg-[#34232B] p-10 text-white">

          <h2 className="text-3xl font-bold">
            Important
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-gray-300">
            CycleLens is designed around pattern awareness rather than
            issuing a medical diagnosis. A prediction or risk pattern
            is not equivalent to a clinical PCOS diagnosis.
          </p>

        </div>

      </section>


      <Footer />

    </main>
  );
}