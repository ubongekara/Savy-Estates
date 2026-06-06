import { useState } from "react";
import { NavLink } from "react-router-dom";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="z-20 bg-[#fd892a] backdrop-blur-2xl w-[92%] md:w-[82%] text-[#ffffff] flex flex-row left-1/2 -translate-x-1/2 mt-5 rounded-2xl fixed items-center justify-between px-5 py-3">
        <h1 className="text-2xl md:text-4xl text-[#000000] text-shadow-xs text-shadow-black font-extrabold">
          Savy Estates
        </h1>
        <ul className="md:flex flex-row hidden font-bold text-black justify-between gap-6">
          <li className="font-bold hover:text-[#ffffff] cursor-pointer">
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          <li className="font-bold hover:text-[#ffffff] cursor-pointer">
            <NavLink to="/properties">Properties</NavLink>
          </li>
          <li className="font-bold hover:text-[#ffffff] cursor-pointer">
            <NavLink to="/about">About</NavLink>
          </li>
          <li className="font-bold hover:text-[#ffffff] cursor-pointer">
            <NavLink to="/services">Services</NavLink>
          </li>
          <li className="font-bold hover:text-[#ffffff] cursor-pointer">
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className=" flex flex-col gap-0.5 md:hidden active:scale-90"
        >
          <div
            className={`bg-[#ffffff] ${isOpen ? "rotate-45 translate-y-1" : ""} h-1 w-4.5 rounded-sm`}
          ></div>
          <div
            className={`bg-[#ffffff] ${isOpen ? "opacity-0" : ""} h-1 w-4.5 rounded-sm`}
          ></div>
          <div
            className={`bg-[#ffffff] ${isOpen ? "-rotate-45 -translate-y-2" : ""} h-1 w-4.5 rounded-sm`}
          ></div>
        </button>
      </nav>

      <div
        className={`fixed mt-17 w-full z-20 md:hidden duration-300 transition-all  ${isOpen ? "opacity-85 translate-y-3 pointer-events-auto " : "pointer-events-none opacity-0 translate-y-0"}`}
      >
        <ul className="bg-[#000000] flex flex-col text-white gap-3 items-center px-3 py-4">
          <li className="font-medium hover:text-[#ff943c] cursor-pointer">
            <NavLink to="/" end onClick={() => setIsOpen(false)}>
              Home
            </NavLink>
          </li>
          <li className="font-medium hover:text-[#ff943c] cursor-pointer">
            <NavLink to="/properties" onClick={() => setIsOpen(false)}>
              Properties
            </NavLink>
          </li>
          <li className="font-medium hover:text-[#ff943c] cursor-pointer">
            <NavLink to="/about" onClick={() => setIsOpen(false)}>
              About
            </NavLink>
          </li>
          <li className="font-medium hover:text-[#ff943c] cursor-pointer">
            <NavLink to="/services" onClick={() => setIsOpen(false)}>
              Services
            </NavLink>
          </li>
          <li className="font-medium hover:text-[#ff943c] cursor-pointer">
            <NavLink to="/contact" onClick={() => setIsOpen(false)}>
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
}

export default NavBar;
