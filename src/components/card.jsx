import house1 from "../assets/house1.jpg";
import house2 from "../assets/house 2.jpg";
import house3 from "../assets/house3.jpg";
import house4 from "../assets/house4.jpg";

function Card({ house, h1, p, h2 }) {
  return (
    <div className=" text-[#ffffff] relative overflow-hidden rounded-lg hover:-translate-y-2 hover:shadow-md shadow-neutral-900 translation-all duration-300 ">
      <img
        src={house}
        alt={h1}
        className="w-full  size-70 rounded-lg object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent"></div>
      <div className="px-4 absolute bottom-0 left-0 right-0 pb-3">
        <h1 className="mt-3 text-xl  font-bold mb-2">{h1}</h1>
        <p className="font-extralight text-sm text-neutral-400">{p}</p>
        <h2 className="text-[21px] text-[#ff943c] font-bold mt-1">{h2}</h2>
      </div>
    </div>
  );
}
export default Card;
