import { useEffect, useState } from "react";
import Card from "../components/card";
import { Link } from "react-router-dom";
import house1 from "../assets/house1.jpg";
import house2 from "../assets/house 2.jpg";
import house3 from "../assets/house3.jpg";
import house4 from "../assets/house4.jpg";
import header4 from "../assets/header4.jpg";
import ServiceCard from "../components/servicecard";

const reviews = [
  {
    quote:
      "Estoria found us our Ikoyi penthouse in under two weeks. Their discretion and market intelligence is unmatched in this industry. We won't use anyone else.",
    name: "Adaeze Okon",
    title: "CEO, Zane Holdings",
  },
  {
    quote:
      "The Lekki land acquisition was handled flawlessly — title verification, survey, allocation. Everything was transparent. I referred three colleagues the same month.",
    name: "Emeka Chukwu",
    title: "Director, First Continental Bank",
  },
  {
    quote:
      "As an expat relocating on short notice, I was anxious. Estoria's team had curated a shortlist within 24 hours. The Asokoro home exceeded every expectation.",
    name: "Fatima Al-Hassan",
    title: "Country Director, World Food Programme",
  },
  {
    quote:
      "I recommend Estoria to every high-net-worth client I work with. Their portfolio is genuinely curated — no noise, only properties of genuine architectural merit.",
    name: "Babatunde Adekunle",
    title: "Architect, BDA Studio",
  },
];

function Home() {
  const [years, setYears] = useState(0);
  const [propertiesCount, setPropertiesCount] = useState(0);
  const [clients, setClients] = useState(0);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [currentReview]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPropertiesCount((p) => {
        if (p >= 120) {
          clearInterval(interval);
          return 120;
        }
        return p + 1;
      });
    }, 10);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setClients((p) => {
        if (p >= 98) {
          clearInterval(interval);
          return 98;
        }
        return p + 1;
      });
    }, 10);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setYears((prev) => {
        if (prev >= 14) {
          clearInterval(interval);
          return 14;
        }
        return prev + 1;
      });
    }, 90);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-linear-to-r from-[#0a0a0a] to-[#270b02] pt-28 md:pt-40 pb-10 px-5 md:px-16">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-full md:hidden">
            <img
              src={header4}
              alt="Luxury Nigerian property"
              className="w-full h-56 object-cover rounded-xl shadow-md shadow-black/50"
            />
          </div>

          {/* Text block */}
          <div className="flex flex-col gap-5 md:w-[50%]">
            <span className="uppercase tracking-widest text-[#ff943c] text-xs font-semibold text-center md:text-left">
              Est. 2006 · Lagos & Abuja
            </span>
            <h1 className="font-extrabold text-center md:text-left text-[#ff943c] text-6xl md:text-7xl leading-tight">
              Find Your
              <br />
              <span className="text-amber-50 italic">Perfect Place.</span>
            </h1>
            <p className="text-neutral-400 text-center md:text-left text-sm leading-relaxed">
              Curating exceptional residences, prime land and landmark
              commercial properties across Nigeria's most coveted addresses
              since 2006.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 items-center md:items-start">
              <Link
                to="/properties"
                className="bg-[#ff943c] text-black active:scale-95 text-sm hover:bg-amber-300 transition-colors px-6 py-4 uppercase font-bold w-full sm:w-auto text-center"
              >
                Explore Properties
              </Link>
              <Link
                to="/contact"
                className="text-[#ff943c] active:scale-95 hover:text-amber-300 hover:border-amber-300 transition-colors text-sm border border-[#ff943c] font-bold px-6 py-4 uppercase w-full sm:w-auto text-center"
              >
                Book Consultation
              </Link>
            </div>
          </div>

          {/* Desktop-only image (hidden on mobile, shown above instead) */}
          <div className="hidden md:block md:w-[50%]">
            <img
              src={header4}
              alt="Luxury Nigerian property"
              className="w-full h-[420px] object-cover rounded-xl shadow-lg shadow-black/50"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="text-white mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: `${propertiesCount}M+`, label: "Properties Sold" },
            { value: "1,200+", label: "Happy Families" },
            { value: `${years} yrs`, label: "Market Experience" },
            { value: `${clients}%`, label: "Client Satisfaction" },
          ].map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center border border-neutral-800 rounded-lg py-4 px-2 bg-neutral-900/40"
            >
              <p className="text-2xl font-extrabold text-[#ff943c]">
                {s.value}
              </p>
              <p className="uppercase text-center text-[11px] md:text-xs text-neutral-400 mt-1 tracking-wide">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Properties ── */}
      <section className="px-5 md:px-16 py-12">
        <div className="flex flex-row mb-8 justify-between items-end">
          <div>
            <h2 className="text-lg text-[#ff943c] font-medium">
              Curated Selection
            </h2>
            <h1 className="font-bold text-white text-3xl md:text-4xl mt-0.5">
              Featured Properties
            </h1>
          </div>
          <Link
            to="/properties"
            className="text-sm font-bold text-[#ff943c] hover:text-amber-300 transition-colors underline underline-offset-2 shrink-0"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card
            house={house1}
            h1="The Meridian Residence"
            p="📍 Victoria Island, Lagos"
            h2="₦485,000,000"
          />
          <Card
            house={house2}
            h1="Eko Heights Penthouse"
            p="📍 Eko Atlantic City, Lagos"
            h2="₦920,000,000"
          />
          <Card
            house={house3}
            h1="Coastal Plots — Ibeju-Lekki"
            p="📍 Ibeju-Lekki Corridor, Lagos"
            h2="₦12,500,000"
          />
          <Card
            house={house4}
            h1="Asokoro Garden Mansion"
            p="📍 Asokoro District, Abuja"
            h2="₦490,000,000"
          />
        </div>
      </section>

      {/* ── Services ── */}
      <section className="px-5 md:px-16 py-12 bg-neutral-950 flex flex-col md:flex-row gap-10">
        <div className="flex flex-col gap-3 md:w-[38%] md:justify-center">
          <h2 className="text-lg text-[#ff943c] font-medium text-center md:text-left">
            What We Do
          </h2>
          <h1 className="font-bold text-center md:text-left text-3xl md:text-4xl text-white">
            Full-Service Real Estate
          </h1>
          <p className="text-neutral-400 text-center md:text-left text-sm leading-relaxed">
            From a first-time land buyer to a seasoned portfolio investor, Savy
            Estates delivers the expertise, discretion and network you need to
            transact with confidence in Nigeria's complex property market.
          </p>
          <Link
            to="/services"
            className="text-[#ff943c] text-sm font-bold hover:text-amber-300 transition-colors text-center md:text-left mt-1"
          >
            See all services →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:w-[62%]">
          <ServiceCard
            emoji="🏛"
            h1="Luxury Acquisition"
            p="Bespoke property search and acquisition for discerning buyers."
          />
          <ServiceCard
            emoji="📐"
            h1="Land Procurement"
            p="End-to-end land procurement with full legal due diligence."
          />
          <ServiceCard
            emoji="💼"
            h1="Property Investment"
            p="Strategic real estate portfolio construction for high-yield assets."
          />
          <ServiceCard
            emoji="🔑"
            h1="Estate Management"
            p="Full facility and tenancy management — repairs, rentals and more."
          />
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="px-5 md:px-16 py-12">
        <h2 className="text-lg text-[#ff943c] font-medium text-center md:text-left">
          Client Stories
        </h2>
        <h1 className="font-bold mb-6 text-center md:text-left text-3xl md:text-4xl text-white mt-0.5">
          What Our Clients Say
        </h1>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl px-6 py-7 min-h-[180px]">
          <p className="text-amber-300 text-lg mb-3">★★★★★</p>
          <p className="italic text-neutral-300 leading-relaxed text-sm md:text-base">
            "{reviews[currentReview].quote}"
          </p>
          <p className="font-extrabold text-amber-50 mt-5">
            {reviews[currentReview].name}
          </p>
          <p className="text-neutral-400 text-sm mt-0.5">
            {reviews[currentReview].title}
          </p>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentReview(i)}
                aria-label={`Review ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  i === currentReview ? "bg-[#ff943c]" : "bg-[#ff943c]/25"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() =>
                setCurrentReview(
                  (prev) => (prev - 1 + reviews.length) % reviews.length,
                )
              }
              className="border border-[#ff943c]/40 text-[#ff943c] w-9 h-9 flex items-center justify-center hover:bg-[#ff943c]/10 transition-colors active:scale-95"
            >
              ←
            </button>
            <button
              onClick={() =>
                setCurrentReview((prev) => (prev + 1) % reviews.length)
              }
              className="border border-[#ff943c]/40 text-[#ff943c] w-9 h-9 flex items-center justify-center hover:bg-[#ff943c]/10 transition-colors active:scale-95"
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="px-5 mx-5 my-8 rounded-xl md:px-16 py-12 bg-[#7a2d00] flex flex-col items-center text-center gap-4">
        <p className="uppercase tracking-widest text-white/60 text-xs font-semibold">
          Ready to Begin?
        </p>
        <h1 className="font-bold text-3xl md:text-4xl text-white">
          Your Next Property Awaits
        </h1>
        <p className="text-white/70 text-sm max-w-md">
          Schedule a private consultation with one of our estate specialists
          today.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-2 w-full sm:w-auto">
          <Link
            to="/contact"
            className="bg-black text-white font-bold px-8 py-3 hover:bg-[#fd892a] transition-colors duration-200 active:scale-95 text-center"
          >
            Get in Touch
          </Link>
          <Link
            to="/properties"
            className="border border-white text-white font-bold px-8 py-3 hover:border-[#fd892a] hover:text-[#fd892a] transition-colors duration-200 active:scale-95 text-center"
          >
            Browse Listings
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
