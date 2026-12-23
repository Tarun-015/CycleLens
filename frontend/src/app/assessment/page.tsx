"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AssessmentPage() {

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitted(true);
  }


  return (
    <main>

      <Navbar />


      <section className="bg-[#FFF2F6] px-6 py-20">

        <div className="mx-auto max-w-4xl text-center">

          <p className="font-semibold text-[#E96A9A]">
            CYCLELENS ASSESSMENT
          </p>

          <h1 className="mt-4 text-5xl font-bold">
            Explore your health patterns.
          </h1>

          <p className="mt-6 text-gray-600">
            This is currently a demonstration interface.
            ML-powered insights will be connected later.
          </p>

        </div>

      </section>


      <section className="mx-auto max-w-3xl px-6 py-20">

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-8 shadow-sm md:p-12"
        >

          <h2 className="text-2xl font-bold">
            Basic Health Information
          </h2>


          <div className="mt-8 grid gap-6 md:grid-cols-2">

            <div>

              <label className="text-sm font-medium">
                Age
              </label>

              <input
                type="number"
                placeholder="Enter your age"
                className="mt-2 w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-[#E96A9A]"
              />

            </div>


            <div>

              <label className="text-sm font-medium">
                Cycle Length
              </label>

              <input
                type="number"
                placeholder="Average days"
                className="mt-2 w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-[#E96A9A]"
              />

            </div>


            <div>

              <label className="text-sm font-medium">
                Height (cm)
              </label>

              <input
                type="number"
                placeholder="Height"
                className="mt-2 w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-[#E96A9A]"
              />

            </div>


            <div>

              <label className="text-sm font-medium">
                Weight (kg)
              </label>

              <input
                type="number"
                placeholder="Weight"
                className="mt-2 w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-[#E96A9A]"
              />

            </div>

          </div>


          <button
            type="submit"
            className="mt-8 w-full rounded-full bg-[#E96A9A] py-4 font-semibold text-white"
          >
            Explore Pattern
          </button>


          {submitted && (

            <div className="mt-8 rounded-2xl bg-[#FDE8F0] p-6">

              <h3 className="font-bold text-[#E96A9A]">
                Demo Submission Successful 🌸
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                The frontend is working. Later this form will send
                your input to the FastAPI backend and ML model.
              </p>

            </div>

          )}

        </form>

      </section>


      <Footer />

    </main>
  );
}