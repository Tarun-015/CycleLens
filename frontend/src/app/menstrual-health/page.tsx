import Link from "next/link";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const stages = [
  {
    title: "Puberty and the first years",
    text: "Periods usually start between ages 10 and 15. Cycles are often irregular for the first two to three years. For teenagers, a typical cycle is 21 to 45 days, and bleeding usually lasts no more than 7 days.",
  },
  {
    title: "Adult years",
    text: "Many people have a period about every 28 days, but 21 to 35 days is a common range. Bleeding usually lasts 2 to 7 days. Pregnancy, hormonal contraception, stress, weight change and a lot of exercise can all change your cycle.",
  },
  {
    title: "Perimenopause",
    text: "Cycles often become irregular again as you approach menopause, which usually starts between ages 45 and 55. Any bleeding after menopause needs to be checked by a doctor.",
  },
];

const seeDoctor = [
  "Your cycles are often shorter than 21 days or longer than 35 days (45 days for teenagers).",
  "You have gone 3 months without a period. If you could be pregnant, take a test first.",
  "Your periods last longer than 7 days.",
  "You bleed between periods, after sex or after menopause.",
  "You have irregular periods along with weight gain, tiredness, facial hair growth or oily skin.",
  "Your first period has not come by age 15.",
];

const sources = [
  {
    name: "NHS: Irregular periods",
    href: "https://www.nhs.uk/conditions/irregular-periods/",
  },
  {
    name: "NHS: Periods",
    href: "https://www.nhs.uk/conditions/periods/",
  },
  {
    name: "American Academy of Pediatrics: Menstrual disorders",
    href: "https://www.healthychildren.org/English/health-issues/conditions/genitourinary-tract/Pages/Menstrual-Disorders.aspx",
  },
  {
    name: "American Academy of Family Physicians: Heavy menstrual bleeding in adolescents",
    href: "https://www.aafp.org/pubs/afp/issues/2020/0515/p633.html",
  },
  {
    name: "Mayo Clinic: Heavy menstrual bleeding",
    href: "https://www.mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829",
  },
];

export default function MenstrualHealthPage() {
  return (
    <main>
      <Navbar />

      <section className="bg-[#FFF2F6] px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="font-semibold text-[#E96A9A]">MENSTRUAL HEALTH</p>

          <h1 className="mt-4 text-5xl font-bold">
            What a typical cycle looks like, and when to get checked.
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Cycles differ from person to person and change with age. Not
            everyone has a 28-day cycle.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold">How to count your cycle</h2>

        <p className="mt-4 max-w-3xl leading-8 text-gray-600">
          Day 1 is the first day of your period. Your cycle length is the
          number of days from day 1 of one period to day 1 of the next. It is
          not the number of days you bleed.
        </p>

        <h2 className="mt-16 text-3xl font-bold">Cycles by life stage</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {stages.map((stage) => (
            <div
              key={stage.title}
              className="rounded-3xl border border-pink-100 bg-white p-8"
            >
              <h3 className="text-xl font-bold">{stage.title}</h3>
              <p className="mt-4 leading-7 text-gray-600">{stage.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-[#34232B] p-10 text-white">
          <h2 className="text-3xl font-bold">When to see a doctor</h2>

          <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-5 leading-7 text-gray-200">
            {seeDoctor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="mt-8 max-w-3xl font-semibold leading-7 text-pink-200">
            Get urgent medical care if you soak through a pad or tampon every
            hour for more than two hours in a row, or if you feel faint or
            dizzy while bleeding heavily.
          </p>
        </div>

        <p className="mt-12 max-w-3xl leading-8 text-gray-600">
          Irregular periods have many causes, including thyroid problems and
          PMOS, the condition previously called PCOS.{" "}
          <Link href="/pcos" className="font-semibold text-[#D94F85] underline">
            Read more about PCOS
          </Link>
          .
        </p>

        <h2 className="mt-16 text-xl font-bold">Sources</h2>

        <ul className="mt-4 space-y-2 text-sm">
          {sources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D94F85] underline"
              >
                {source.name}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-gray-500">
          This page is general information, not a diagnosis or medical advice.
        </p>
      </section>

      <Footer />
    </main>
  );
}
