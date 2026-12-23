import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const symptoms = [
  {
    title: "Irregular Cycles",
    description:
      "Cycles that vary significantly or remain consistently unpredictable.",
  },
  {
    title: "Persistent Acne",
    description:
      "Ongoing acne patterns that may be relevant to discuss in a broader hormonal context.",
  },
  {
    title: "Hair Growth Changes",
    description:
      "Changes in facial or body hair patterns that may be worth tracking.",
  },
  {
    title: "Hair Loss",
    description:
      "Persistent hair thinning or unusual hair changes.",
  },
  {
    title: "Weight Changes",
    description:
      "Unexpected or persistent changes can be useful health information.",
  },
  {
    title: "Skin Changes",
    description:
      "Persistent skin changes may have multiple possible causes.",
  },
];

export default function SymptomsPage() {
  return (
    <main>

      <Navbar />

      <section className="bg-[#FFF2F6] px-6 py-24">

        <div className="mx-auto max-w-5xl">

          <p className="font-semibold text-[#E96A9A]">
            SYMPTOM AWARENESS
          </p>

          <h1 className="mt-4 text-5xl font-bold">
            Understanding patterns, not self-diagnosing.
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Individual symptoms can have many causes. Looking at
            persistent patterns over time can provide more useful
            context than focusing on a single symptom.
          </p>

        </div>

      </section>


      <section className="mx-auto max-w-6xl px-6 py-20">

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {symptoms.map((symptom) => (
            <div
              key={symptom.title}
              className="rounded-3xl bg-white p-8 shadow-sm"
            >

              <div className="mb-5 text-3xl">
                🌸
              </div>

              <h2 className="text-xl font-bold">
                {symptom.title}
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                {symptom.description}
              </p>

            </div>
          ))}

        </div>

      </section>


      <Footer />

    </main>
  );
}