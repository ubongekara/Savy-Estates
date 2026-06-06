import headerImage from "../assets/header4.jpg";

function About() {
  return (
    <>
      {/* Hero */}
      <section className="w-full bg-linear-to-r from-[#0a0a0a] to-[#270b02] pt-28 md:pt-40 pb-16 px-5 md:px-16">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2 flex flex-col md:float-left gap-5">
            <span className="uppercase tracking-widest text-[#ff943c] text-xs font-semibold">
              Est. 2006 · Lagos & Abuja
            </span>
            <h1 className="text-[#ffffff] font-extrabold text-4xl md:text-6xl leading-tight">
              Built on Trust,{" "}
              <span className="text-[#ff943c] italic">Driven by</span>{" "}
              Excellence
            </h1>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Founded by Chidi Osei, a chartered surveyor with roots in Lagos
              and Abuja, Estoria was born from a conviction that Nigerian
              property buyers deserved better — more transparency, deeper market
              knowledge, and transactions handled with genuine integrity.
            </p>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Eighteen years later, we've facilitated over ₦120 billion in
              property transactions across Nigeria, built a team of 40+
              specialists, and earned a reputation as the trusted partner of
              choice for executives, diplomats, institutions and diaspora
              investors.
            </p>
          </div>

          <div className="md:float-right w-full md:w-[50%]">
            <img
              src={headerImage}
              alt="Estoria office"
              className="w-full size-110 object-cover rounded-xl shadow-lg shadow-black/40"
            />
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-neutral-950 px-5 md:px-16 py-14 text-white">
        <div className="text-center mb-10">
          <h2 className="text-[#ff943c] font-medium text-xl md:text-2xl">
            What We Stand For
          </h2>
          <h1 className="font-bold text-3xl md:text-4xl text-white mt-1">
            Our Mission & Values
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              emoji: "🔍",
              title: "Transparency",
              desc: "Every deal we close is fully documented and explained. No hidden fees, no ambiguous terms — just clear, honest transactions from start to finish.",
            },
            {
              emoji: "🤝",
              title: "Integrity",
              desc: "We never prioritise commission over our clients' best interests. Our reputation is built on decades of doing the right thing, even when no one is watching.",
            },
            {
              emoji: "🏆",
              title: "Excellence",
              desc: "From the quality of our listings to the precision of our due diligence, we hold every element of our service to the highest possible standard.",
            },
            {
              emoji: "📍",
              title: "Local Expertise",
              desc: "We know Nigerian real estate intimately — the corridors, the undervalued zones, the upcoming developments. That knowledge is your competitive edge.",
            },
            {
              emoji: "🌍",
              title: "Diaspora-Friendly",
              desc: "Buying from abroad? We've built processes specifically for diaspora investors — virtual tours, remote signing, and end-to-end estate management.",
            },
            {
              emoji: "⚖️",
              title: "Legal Rigour",
              desc: "Every property in our portfolio has been vetted for clear title. We partner with top-tier property lawyers to protect your investment.",
            },
          ].map((v) => (
            <div
              key={v.title}
              className="bg-neutral-900 px-5 py-5 rounded-lg border border-neutral-800"
            >
              <span className="text-2xl">{v.emoji}</span>
              <h3 className="font-bold text-white text-lg mt-2 mb-1">
                {v.title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-neutral-950 px-5 md:px-16 py-14 text-white">
        <div className="text-center mb-10">
          <h2 className="text-[#ff943c] font-medium text-xl md:text-2xl">
            The People Behind It
          </h2>
          <h1 className="font-bold text-3xl md:text-4xl text-white mt-1">
            Leadership Team
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Chidi Osei",
              role: "Founder & CEO",
              bio: "Chartered surveyor with 25+ years in Nigerian real estate. Former advisor to the Lagos State Housing Authority.",
              initials: "CO",
            },
            {
              name: "Amaka Nwosu",
              role: "Head of Acquisitions",
              bio: "Leads all high-value property sourcing. Responsible for over ₦40B in closed transactions since joining in 2011.",
              initials: "AN",
            },
            {
              name: "Tunde Adeyemi",
              role: "Director, Legal & Compliance",
              bio: "Former property litigator. Ensures every transaction meets the highest standards of title integrity and regulatory compliance.",
              initials: "TA",
            },
          ].map((m) => (
            <div
              key={m.name}
              className="bg-neutral-900 rounded-xl border border-neutral-800 px-5 py-6 flex flex-col gap-3"
            >
              <div className="w-14 h-14 rounded-full bg-[#7a2d00] flex items-center justify-center text-[#ff943c] font-extrabold text-lg">
                {m.initials}
              </div>
              <div>
                <p className="font-bold text-white text-lg">{m.name}</p>
                <p className="text-[#ff943c] text-sm font-medium">{m.role}</p>
              </div>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {m.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 mx-5 my-8 rounded-xl md:px-16 py-12 bg-[#7a2d00] flex flex-col items-center text-center gap-4">
        <p className="uppercase tracking-widest text-white/60 text-xs font-semibold">
          Ready to work with us?
        </p>
        <h1 className="font-bold text-3xl md:text-4xl text-white">
          Let's Find Your Next Property
        </h1>
        <p className="text-white/70 text-sm max-w-md">
          Whether you're a first-time buyer or a seasoned investor, our team is
          ready to guide you through every step.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <a
            href="/contact"
            className="bg-black text-white font-bold px-8 py-3 hover:bg-[#fd892a] transition-colors duration-200 active:scale-95"
          >
            Get in Touch
          </a>
          <a
            href="/properties"
            className="border border-white text-white font-bold px-8 py-3 hover:border-[#fd892a] hover:text-[#fd892a] transition-colors duration-200 active:scale-95"
          >
            Browse Listings
          </a>
        </div>
      </section>
    </>
  );
}

export default About;
