// src/app/magic/page.tsx

"use client";

import { useState } from "react";

export default function MagicPage() {
  const [count, setCount] = useState(0);

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-indigo-900 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Floating Background Circles */}
      <div className="absolute inset-0 -z-10">
        <div className="w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse absolute top-10 left-10"></div>
        <div className="w-96 h-96 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-bounce absolute bottom-20 right-20"></div>
      </div>

      {/* Heading */}
      <h1 className="text-5xl md:text-7xl font-extrabold text-center mb-6 animate-pulse drop-shadow-lg">
        🔮 Welcome to the Magic World
      </h1>
      <p className="text-lg md:text-2xl text-center max-w-2xl mb-10 text-gray-300">
        Explore mysterious powers, collect energy, and unlock secrets hidden in
        the stars ✨
      </p>

      {/* Interactive Button */}
      <button
        onClick={() => setCount(count + 1)}
        className="px-8 py-4 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-purple-600 hover:to-pink-600 text-white text-xl font-semibold shadow-lg hover:scale-105 transition-transform duration-300"
      >
        ⚡ Collect Energy ({count})
      </button>

      {/* Magic Cards */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 max-w-5xl w-full">
        {[
          { title: "Mystic Forest", desc: "A land full of glowing spirits 🌲" },
          { title: "Crystal Cave", desc: "Shining gems hold magical powers 💎" },
          { title: "Ancient Temple", desc: "Secrets of old guardians ⛩️" },
          { title: "Dark Sky", desc: "Watch the shooting stars fall 🌌" },
          { title: "Fire Realm", desc: "Burning energy of dragons 🔥" },
          { title: "Ice Valley", desc: "Frozen whispers of spirits ❄️" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-lg hover:scale-105 hover:shadow-2xl transition-all duration-300"
          >
            <h2 className="text-2xl font-bold mb-2">{item.title}</h2>
            <p className="text-gray-300">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-400 text-center text-sm">
        © {new Date().getFullYear()} Magical World. All rights reserved.
      </footer>
    </main>
  );
}
