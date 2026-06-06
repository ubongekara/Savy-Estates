import { useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/card";
import house1 from "../assets/house1.jpg";
import house2 from "../assets/house 2.jpg";
import house3 from "../assets/house3.jpg";
import house4 from "../assets/house4.jpg";
import house5 from "../assets/house5.jpg";
import house6 from "../assets/house6.jpg";
import land1 from "../assets/land1.jpg";
import land2 from "../assets/land2.jpg";
import land3 from "../assets/land3.jpg";

const properties = [
  {
    house: house1,
    h1: "The Meridian Residence",
    p: "📍 Victoria Island, Lagos",
    h2: "₦485,000,000",
    type: "House",
    tag: "Featured",
  },
  {
    house: house2,
    h1: "Eko Heights Penthouse",
    p: "📍 Eko Atlantic City, Lagos",
    h2: "₦920,000,000",
    type: "House",
    tag: "Luxury",
  },
  {
    house: house3,
    h1: "Coastal Plots — Ibeju-Lekki",
    p: "📍 Ibeju-Lekki Corridor, Lagos",
    h2: "₦12,500,000",
    type: "Land",
    tag: "Hot Deal",
  },
  {
    house: house4,
    h1: "Asokoro Garden Mansion",
    p: "📍 Asokoro District, Abuja",
    h2: "₦490,000,000",
    type: "House",
    tag: "New",
  },
  {
    house: house5,
    h1: "Lagos Lagoon Villa",
    p: "📍 Lekki, Lagos",
    h2: "₦1,200,000,000",
    type: "House",
    tag: "Luxury",
  },
  {
    house: house6,
    h1: "Abuja Skyline Apartment",
    p: "📍 Garki, Abuja",
    h2: "₦850,000,000",
    type: "House",
    tag: null,
  },
  {
    house: land1,
    h1: "Epe Waterfront Land",
    p: "📍 Epe, Lagos",
    h2: "₦8,500,000",
    type: "Land",
    tag: "Hot Deal",
  },
  {
    house: land2,
    h1: "Katampe Extension Plot",
    p: "📍 Katampe, Abuja",
    h2: "₦22,000,000",
    type: "Land",
    tag: null,
  },
  {
    house: land3,
    h1: "Bogije Estate Land",
    p: "📍 Bogije, Lagos",
    h2: "₦15,000,000",
    type: "Land",
    tag: "New",
  },
];

const tagColors = {
  Featured: "bg-[#ff943c]/15 text-[#ff943c] border-[#ff943c]/30",
  Luxury: "bg-purple-500/10 text-purple-300 border-purple-500/30",
  "Hot Deal": "bg-red-500/10 text-red-400 border-red-500/30",
  New: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
};

const filters = ["All", "House", "Land"];

function Properties() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? properties : properties.filter((p) => p.type === active);

  return (
    <>
      {/* Hero */}
      <section className="w-full bg-linear-to-r from-[#0a0a0a] to-[#270b02] pt-28 md:pt-40 pb-16 px-5 md:px-16 text-white">
        <div className="max-w-2xl">
          <span className="uppercase tracking-widest text-[#ff943c] text-xs font-semibold">
            Personally vetted by our team
          </span>
          <h1 className="font-extrabold text-4xl md:text-6xl text-white mt-2 leading-tight">
            Our <span className="text-[#ff943c] italic">Properties</span>
          </h1>
          <p className="text-neutral-400 text-sm leading-relaxed mt-4 max-w-lg">
            Every property in our portfolio is handpicked and verified. We list
            only what we'd be proud to recommend to a close friend — no noise,
            only quality.
          </p>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-neutral-900 border-y border-neutral-800 px-5 md:px-16 py-5">
        <div className="flex flex-wrap gap-6 md:gap-12 items-center justify-between">
          <div className="flex gap-6 md:gap-10 flex-wrap">
            {[
              { value: `${properties.length}`, label: "Active Listings" },
              {
                value: `${properties.filter((p) => p.type === "House").length}`,
                label: "Residential",
              },
              {
                value: `${properties.filter((p) => p.type === "Land").length}`,
                label: "Land Plots",
              },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-[#ff943c] font-extrabold text-xl">
                  {s.value}
                </p>
                <p className="text-neutral-400 text-xs uppercase tracking-widest">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
          <Link
            to="/contact"
            className="text-sm font-bold text-[#ff943c] border border-[#ff943c]/40 px-4 py-2 hover:bg-[#ff943c]/10 transition-colors active:scale-95"
          >
            Book a Viewing →
          </Link>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-12 px-5 md:px-16">
        {/* Filter tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 text-sm font-bold uppercase tracking-wider transition-colors active:scale-95 ${
                active === f
                  ? "bg-[#ff943c] text-black"
                  : "border border-neutral-700 text-neutral-400 hover:border-[#ff943c] hover:text-[#ff943c]"
              }`}
            >
              {f}
              <span className="ml-2 text-xs font-normal opacity-60">
                {f === "All"
                  ? properties.length
                  : properties.filter((p) => p.type === f).length}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((prop, i) => (
            <div key={i} className="relative group">
              {prop.tag && (
                <span
                  className={`absolute top-3 left-3 z-10 text-xs font-semibold border px-2.5 py-0.5 rounded-full backdrop-blur-sm ${tagColors[prop.tag]}`}
                >
                  {prop.tag}
                </span>
              )}
              <Card house={prop.house} h1={prop.h1} p={prop.p} h2={prop.h2} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-neutral-500">
            <p className="text-4xl mb-3">🏚</p>
            <p className="font-bold text-white text-lg">No listings found</p>
            <p className="text-sm mt-1">Try a different filter.</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="px-5 mx-5 my-8 rounded-xl md:px-16 py-12 bg-[#7a2d00] flex flex-col items-center text-center gap-4">
        <p className="uppercase tracking-widest text-white/60 text-xs font-semibold">
          Don't see what you're looking for?
        </p>
        <h1 className="font-bold text-3xl md:text-4xl text-white">
          We Have Off-Market Listings
        </h1>
        <p className="text-white/70 text-sm max-w-md">
          Many of our finest properties are never publicly listed. Speak to a
          specialist and we'll find what you need from our private network.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <Link
            to="/contact"
            className="bg-black text-white font-bold px-8 py-3 hover:bg-[#fd892a] transition-colors duration-200 active:scale-95"
          >
            Speak to a Specialist
          </Link>
          <Link
            to="/services"
            className="border border-white text-white font-bold px-8 py-3 hover:border-[#fd892a] hover:text-[#fd892a] transition-colors duration-200 active:scale-95"
          >
            Our Services
          </Link>
        </div>
      </section>
    </>
  );
}
export default Properties;
