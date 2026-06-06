import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className=" px-5 pt-9 pb-3 bg-[#220a02] text-white">
      <div className="flex flex-col md:flex-row gap-10 md:gap-40">
        <div>
          <h1 className="text-3xl  font-bold">Savy Estates</h1>
          <p className="text-sm text-neutral-300 mt-2 max-w-xs">
            Nigeria's premier luxury property agency. Curating exceptional
            homes, land and commercial opportunities since 2006.
          </p>
        </div>

        <div>
          <h1 className="text-[#ff9f51] text-lg font-bold uppercase">
            Navigate
          </h1>
          <ul className="text-sm text-neutral-300 mt-2 flex flex-col gap-1">
            <li className="font-medium hover:text-[#ff943c] cursor-pointer">
              <Link to="/" end>
                Home
              </Link>
            </li>
            <li className="font-medium hover:text-[#ff943c] cursor-pointer">
              <Link to="/properties">Properties</Link>
            </li>
            <li className="font-medium hover:text-[#ff943c] cursor-pointer">
              <Link to="/about">About</Link>
            </li>
            <li className="font-medium hover:text-[#ff943c] cursor-pointer">
              <Link to="/services">Services</Link>
            </li>
            <li className="font-medium hover:text-[#ff943c] cursor-pointer">
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h1 className="text-[#ff9f51] text-lg uppercase font-bold">
            Property Types
          </h1>
          <ul className="text-sm text-neutral-400 mt-2 flex flex-col gap-1">
            <li className="font- cursor-pointer">Houses</li>
            <li className="font-medium cursor-pointer">Apartments</li>
            <li className="font-medium cursor-pointer">Land</li>
            <li className="font-medium cursor-pointer">Commercial</li>
            <li className="font-medium cursor-pointer">Penthouses</li>
          </ul>
        </div>
      </div>
      <hr className="w-full mt-5 mb-1 text-neutral-800" />
      <p className="text-xs text-center text-neutral-600">
        © 2024 Savy Real Estate Nigeria Ltd. All rights reserved.
      </p>
    </footer>
  );
}
export default Footer;
