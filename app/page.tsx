"use client";

import { useState } from "react";

const signs = [
  "Aries", "Taurus", "Gemini", "Cancer",
  "Leo", "Virgo", "Libra", "Scorpio",
  "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const categories = [
  "Family", "Friendship", "Career", "Love", "Personal Growth"
];

export default function Home() {
  const [sign, setSign] = useState("Sagittarius");
  const [language, setLanguage] = useState("English");

  return (
    <main className="min-h-screen bg-[#080d20] text-[#f8e9bd] px-5 py-8">
      <header className="flex justify-between items-center max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold tracking-widest text-yellow-400">
          ✦ ZODIAC
        </h2>

        <button
          onClick={() =>
            setLanguage(language === "English" ? "اردو" : "English")
          }
          className="border border-yellow-500 rounded-lg px-4 py-2"
        >
          {language}
        </button>
      </header>

      <section className="text-center py-16">
        <p className="text-yellow-400 tracking-widest">
          YOUR DAILY COSMIC JOURNAL
        </p>

        <h1 className="text-5xl font-bold mt-5">
          Discover Your Zodiac
        </h1>

        <p className="text-gray-400 mt-5">
          Explore yourself, your relationships and your goals.
        </p>
      </section>

      <section className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-semibold mb-5">
          Choose Your Zodiac Sign
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {signs.map((item) => (
            <button
              key={item}
              onClick={() => setSign(item)}
              className={`p-4 rounded-xl border transition ${
                sign === item
                  ? "bg-yellow-600 text-black border-yellow-400"
                  : "bg-[#111a31] border-gray-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-yellow-700 p-6 bg-[#111a31]">
          <p className="text-yellow-400">✦ DAILY REFLECTION</p>
          <h2 className="text-3xl font-bold mt-3">{sign}</h2>
          <p className="text-gray-300 mt-4 leading-7">
            Today is a good opportunity to focus on communication,
            patience and personal growth. Take time to understand
            yourself and the people around you.
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-10 mb-5">
          Explore Your Life
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((item) => (
            <div
              key={item}
              className="p-6 rounded-xl bg-[#111a31] border border-gray-700"
            >
              <span className="text-yellow-400 text-2xl">✦</span>
              <h3 className="text-xl font-semibold mt-3">{item}</h3>
              <p className="text-gray-400 text-sm mt-2">
                Explore thoughtful reflections about {item.toLowerCase()}.
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-gray-500 text-xs mt-16">
        For entertainment and self-reflection only.
        Astrology is not scientifically proven and cannot predict the future.
      </footer>
    </main>
  );
}
