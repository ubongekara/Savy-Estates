import { Link } from "react-router-dom";

const services = [
  {
    emoji: "🏛",
    title: "Luxury Acquisition",
    short: "Off-market access to Nigeria's finest residences.",
    desc: "Bespoke property search and acquisition for discerning buyers. We scour our exclusive off-market network to find homes that are never publicly listed — from Ikoyi waterfront penthouses to Maitama garden mansions.",
    tags: ["Residential", "Off-Market", "High-Value"],
  },
  {
    emoji: "📐",
    title: "Land Procurement",
    short: "Secure land with full title confidence.",
    desc: "End-to-end land procurement with full legal due diligence, title verification (C of O, R of O, CTOA), survey and allocation processing. We eliminate the risk that comes with buying land in Nigeria's complex regulatory environment.",
    tags: ["C of O", "Survey", "Due Diligence"],
  },
  {
    emoji: "💼",
    title: "Property Investment",
    short: "Build a high-yield real estate portfolio.",
    desc: "Strategic real estate portfolio construction for investors seeking capital appreciation and rental income. We identify undervalued corridors, emerging zones, and high-demand assets — then help you acquire and structure them for maximum return.",
    tags: ["Portfolio", "ROI", "Diaspora"],
  },
  {
    emoji: "🔑",
    title: "Estate Management",
    short: "We manage your property — you collect returns.",
    desc: "Comprehensive facility and tenancy management. We handle everything — repairs, rentals, rent collection, tenant vetting, and statutory compliance on your behalf. Perfect for diaspora investors and busy executives.",
    tags: ["Tenancy", "Maintenance", "Compliance"],
  },
  {
    emoji: "⚖️",
    title: "Legal & Documentation",
    short: "Watertight transactions from offer to deed.",
    desc: "Full legal support from offer letters to deed of assignment. Our in-house solicitors and partner law firms protect your interests at every stage — ensuring every title is clean, every clause is fair, and every document is airtight.",
    tags: ["Deed", "Title", "Solicitors"],
  },
  {
    emoji: "🏗",
    title: "Development Advisory",
    short: "From raw land to completed development.",
    desc: "Feasibility studies, planning approvals, and development consulting for residential and mixed-use projects. We guide developers from site selection through regulatory approvals to project delivery — minimising cost overruns and delays.",
    tags: ["Feasibility", "Planning", "Mixed-Use"],
  },
];

const steps = [
  {
    n: "01",
    title: "Initial Consultation",
    desc: "We begin with a detailed one-on-one session to understand your goals, budget, timeline, and specific requirements — whether buying, investing, or relocating.",
  },
  {
    n: "02",
    title: "Curated Shortlist",
    desc: "We present only properties or opportunities that precisely match your criteria. No noise, no time-wasting — just a tightly curated selection of the most relevant options.",
  },
  {
    n: "03",
    title: "Site Visits & Due Diligence",
    desc: "We accompany you to every viewing and verify all documents, surveys and titles before you commit. Your legal and financial exposure is minimised at every step.",
  },
  {
    n: "04",
    title: "Negotiation & Closing",
    desc: "We negotiate assertively on your behalf, coordinate with lawyers, and manage the entire closing process — so you can sign with confidence and move forward.",
  },
];

function Services() {
  return (
    <>
      <section className="w-full bg-linear-to-r from-[#0a0a0a] to-[#270b02] pt-28 md:pt-40 pb-16 px-5 md:px-16 text-white">
        <div className="max-w-2xl">
          <span className="uppercase tracking-widest text-[#ff943c] text-xs font-semibold">
            Full-Service Real Estate
          </span>
          <h1 className="font-extrabold text-4xl md:text-6xl text-white mt-2 leading-tight">
            Everything You Need,{" "}
            <span className="text-[#ff943c] italic">Under One Roof</span>
          </h1>
          <p className="text-neutral-400 text-sm leading-relaxed mt-4 max-w-lg">
            From first-time land buyers to seasoned portfolio investors, Savy
            Estates delivers the expertise, discretion, and network you need to
            transact with confidence in Nigeria's complex property market.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="px-5 md:px-16 py-14">
        <div className="text-center mb-10">
          <h2 className="text-[#ff943c] font-medium text-xl md:text-2xl">
            What We Offer
          </h2>
          <h1 className="font-bold text-3xl md:text-4xl text-white mt-1">
            Our Services
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-neutral-900 border border-neutral-800 rounded-xl px-5 py-6 flex flex-col gap-3 hover:border-[#ff943c]/40 transition-colors duration-200"
            >
              <span className="text-3xl">{s.emoji}</span>
              <div>
                <h3 className="font-bold text-white text-xl">{s.title}</h3>
                <p className="text-[#ff943c] text-sm font-medium mt-0.5">
                  {s.short}
                </p>
              </div>
              <p className="text-neutral-400 text-sm leading-relaxed flex-1">
                {s.desc}
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold text-[#ff943c] bg-[#ff943c]/10 border border-[#ff943c]/20 px-2 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-neutral-950 px-5 md:px-16 py-14 text-white">
        <div className="text-center mb-10">
          <h2 className="text-[#ff943c] font-medium text-xl md:text-2xl">
            Why Savy Estates
          </h2>
          <h1 className="font-bold text-3xl md:text-4xl text-white mt-1">
            The Savy Difference
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: "🛡",
              title: "Title Guaranteed",
              desc: "Every property we recommend has passed our rigorous title verification process.",
            },
            {
              icon: "📡",
              title: "Off-Market Access",
              desc: "Our network gives you access to deals that never appear on public listing platforms.",
            },
            {
              icon: "🌍",
              title: "Diaspora Ready",
              desc: "Remote buying, virtual tours, and full management — we've built this for buyers abroad.",
            },
            {
              icon: "⚡",
              title: "Fast Turnaround",
              desc: "We move quickly. Most clients receive a curated shortlist within 24–48 hours.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-neutral-900 border border-neutral-800 rounded-xl px-5 py-5 text-center flex flex-col items-center gap-2"
            >
              <span className="text-3xl">{item.icon}</span>
              <h3 className="font-bold text-white text-base">{item.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Process */}
      <section className="text-white px-5 md:px-16 py-14">
        <div className="text-center mb-10">
          <h2 className="text-[#ff943c] font-medium text-xl md:text-2xl">
            How It Works
          </h2>
          <h1 className="font-bold text-3xl md:text-4xl text-white mt-1">
            Our Process
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-800 border border-neutral-800 rounded-xl overflow-hidden">
          {steps.map((step) => (
            <div key={step.n} className="bg-[#0d0d0d] px-6 py-7">
              <p className="text-5xl font-extrabold text-[#fd892a] opacity-15 leading-none mb-2">
                {step.n}
              </p>
              <h3 className="font-bold text-white text-xl mb-2">
                {step.title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 mx-5 my-8 rounded-xl md:px-16 py-12 bg-[#7a2d00] flex flex-col items-center text-center gap-4">
        <p className="uppercase tracking-widest text-white/60 text-xs font-semibold">
          Ready to get started?
        </p>
        <h1 className="font-bold text-3xl md:text-4xl text-white">
          Let's Work Together
        </h1>
        <p className="text-white/70 text-sm max-w-md">
          Book a free consultation with one of our estate specialists and let's
          figure out the best path forward for your property goals.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <Link
            to="/contact"
            className="bg-black text-white font-bold px-8 py-3 hover:bg-[#fd892a] transition-colors duration-200 active:scale-95"
          >
            Book a Consultation
          </Link>
          <Link
            to="/properties"
            className="border border-white text-white font-bold px-8 py-3 hover:border-[#fd892a] hover:text-[#fd892a] transition-colors duration-200 active:scale-95"
          >
            Browse Listings
          </Link>
        </div>
      </section>
    </>
  );
}

export default Services;
