function ServiceCard({ emoji, h1, p }) {
  return (
    <div className="border border-neutral-700 px-3 py-4 hover:border-[#ff943c] transition-all duration-300">
      <p className="text-2xl mb-3">{emoji}</p>
      <h1 className="text-md md:text-lg font-bold mb-2 text-white leading-snug">
        {h1}
      </h1>
      <p className="text-xs md:text-sm  text-neutral-400 leading-relaxed">
        {p}
      </p>
    </div>
  );
}

export default ServiceCard;
