import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);
  };

  return (
    <>
      <section className="w-full bg-linear-to-r from-[#0a0a0a] to-[#270b02] pt-28 md:pt-40 pb-14 px-5 md:px-16 text-white">
        <div className="max-w-2xl">
          <span className="uppercase tracking-widest text-[#ff943c] text-xs font-semibold">
            We'd love to hear from you
          </span>
          <h1 className="font-extrabold text-4xl md:text-6xl text-white mt-2 leading-tight">
            Get In <span className="text-[#ff943c] italic">Touch</span>
          </h1>
          <p className="text-neutral-400 text-sm leading-relaxed mt-4 max-w-lg">
            Whether you're buying, investing, or just exploring your options —
            our team is ready to guide you. Reach out and we'll respond within
            24 hours.
          </p>
        </div>
      </section>

      <section className="px-5 md:px-16 py-14 text-white grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-[#ff943c] font-medium text-lg mb-1">
            Send a Message
          </h2>
          <h1 className="font-bold text-2xl md:text-3xl text-white mb-6">
            We'll Get Back to You
          </h1>

          {submitted ? (
            <div className="bg-neutral-900 border border-neutral-700 rounded-xl px-6 py-10 text-center flex flex-col items-center gap-3">
              <span className="text-4xl">✅</span>
              <h2 className="font-bold text-xl text-white">Message Received</h2>
              <p className="text-neutral-400 text-sm">
                Thank you for reaching out. One of our specialists will contact
                you within 24 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: "",
                  });
                }}
                className="mt-3 border border-[#ff943c] text-[#ff943c] text-sm font-bold px-6 py-2 hover:bg-[#ff943c]/10 transition-colors active:scale-95"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-neutral-400 text-xs uppercase tracking-widest">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Adaeze Okon"
                    className="bg-neutral-900 border border-neutral-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-[#ff943c] placeholder:text-neutral-600 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-neutral-400 text-xs uppercase tracking-widest">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="bg-neutral-900 border border-neutral-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-[#ff943c] placeholder:text-neutral-600 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-neutral-400 text-xs uppercase tracking-widest">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+234 800 000 0000"
                    className="bg-neutral-900 border border-neutral-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-[#ff943c] placeholder:text-neutral-600 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-neutral-400 text-xs uppercase tracking-widest">
                    I'm Interested In
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="bg-neutral-900 border border-neutral-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-[#ff943c] transition-colors"
                  >
                    <option value="">Select a topic</option>
                    <option value="buying">Buying a Property</option>
                    <option value="land">Land Procurement</option>
                    <option value="investment">Property Investment</option>
                    <option value="management">Estate Management</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-neutral-400 text-xs uppercase tracking-widest">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your property goals, budget, preferred location..."
                  className="bg-neutral-900 border border-neutral-700 text-white text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-[#ff943c] placeholder:text-neutral-600 resize-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="bg-[#ff943c] text-black font-bold text-sm uppercase tracking-wider py-4 px-6 hover:bg-amber-300 transition-colors active:scale-95 mt-1"
              >
                Send Message →
              </button>
            </form>
          )}
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <h2 className="text-[#ff943c] font-medium text-lg mb-1">
              Our Offices
            </h2>
            <h1 className="font-bold text-2xl md:text-3xl text-white mb-6">
              Find Us
            </h1>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl px-5 py-5">
              <p className="text-[#ff943c] text-xs uppercase tracking-widest font-semibold mb-2">
                Lagos (Head Office)
              </p>
              <p className="text-white font-bold text-lg">Victoria Island</p>
              <p className="text-neutral-400 text-sm mt-1">
                15 Adeola Odeku Street, Victoria Island, Lagos 101241
              </p>
              <div className="mt-3 flex flex-col gap-1 text-sm text-neutral-400">
                <p>📞 +234 (0) 812 345 6789</p>
                <p>✉️ lagos@savyestates.com</p>
                <p>🕐 Mon – Fri, 8am – 6pm</p>
              </div>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl px-5 py-5">
              <p className="text-[#ff943c] text-xs uppercase tracking-widest font-semibold mb-2">
                Abuja (Branch Office)
              </p>
              <p className="text-white font-bold text-lg">Maitama District</p>
              <p className="text-neutral-400 text-sm mt-1">
                Plot 4B, Aguiyi Ironsi Street, Maitama, Abuja 900271
              </p>
              <div className="mt-3 flex flex-col gap-1 text-sm text-neutral-400">
                <p>📞 +234 (0) 809 876 5432</p>
                <p>✉️ abuja@savyestates.com</p>
                <p>🕐 Mon – Fri, 8am – 5pm</p>
              </div>
            </div>
          </div>

          {/* Quick contact options */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://wa.me/2348123456789"
              target="_blank"
              rel="noreferrer"
              className="bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-4 flex flex-col gap-1 hover:border-[#ff943c]/50 transition-colors"
            >
              <span className="text-2xl">💬</span>
              <p className="text-white font-bold text-sm">WhatsApp</p>
              <p className="text-neutral-500 text-xs">Chat with us directly</p>
            </a>

            <a
              href="mailto:hello@savyestates.com"
              className="bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-4 flex flex-col gap-1 hover:border-[#ff943c]/50 transition-colors"
            >
              <span className="text-2xl">✉️</span>
              <p className="text-white font-bold text-sm">Email Us</p>
              <p className="text-neutral-500 text-xs">hello@savyestates.com</p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
