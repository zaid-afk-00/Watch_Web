import React from "react";
import { Menu, Heart } from "lucide-react";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 bg-white w-full h-23 flex items-center justify-between px-6 rounded-b-2xl">
      <button className="text-black cursor-pointer px-2 py-2 rounded-full hover:bg-gray-200 transition duration-300">
        <Menu size={22} />
      </button>

      <div className="h-full flex items-center overflow-hidden">
        <img
          src={logo}
          alt="Watch Archive"
          className="brightness-0 h-30 w-auto max-w-none shrink-0 object-contain"
        />
      </div>

      <button className="text-black cursor-pointer px-2 py-2 rounded-full hover:bg-gray-200 transition duration-300">
        <Heart size={22} />
      </button>
    </div>
  );
};

export default Navbar;
