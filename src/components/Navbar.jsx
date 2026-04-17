import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full px-6 md:px-12 py-6 flex items-center justify-between">
      <h1 className="text-3xl font-bold text-white">PulseBeat</h1>

      <ul className="hidden md:flex gap-10 text-gray-300 font-medium">
        <li className="cursor-pointer hover:text-white transition">Home</li>
        <li className="cursor-pointer hover:text-white transition">Products</li>
        <li className="cursor-pointer hover:text-white transition">About</li>
      </ul>

      <button className="bg-white text-black px-6 py-2.5 rounded-full font-semibold hover:scale-105 transition cursor-pointer">
        Buy Now
      </button>
    </nav>
  );
};

export default Navbar;
