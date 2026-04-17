import React from "react";
import redImg from "../assets/hero-red.png";
import blueImg from "../assets/hero-blue.png";
import greenImg from "../assets/hero-green.png";

const products = {
  1: {
    image: redImg,
    price: "₹4,999",
    oldPrice: "₹6,999",
    desc: "Smart touch controls, 40hr battery & noise cancellation.",
    bg: "from-red-500 via-rose-400 to-red-700",
  },

  2: {
    image: blueImg,
    price: "₹5,499",
    oldPrice: "₹7,499",
    desc: "Premium sound with stronger bass and fast charging.",
    bg: "from-blue-500 via-sky-400 to-blue-700",
  },

  3: {
    image: greenImg,
    price: "₹5,999",
    oldPrice: "₹8,499",
    desc: "Luxury matte finish with ANC and ultra comfort.",
    bg: "from-emerald-400 via-green-300 to-emerald-700",
  },
};

const Hero = ({ active, setActive }) => {
  const item = products[active];

  return (
    <section className="px-4 sm:px-6 md:px-8 py-6 md:py-8">
      <div
        className={`max-w-7xl mx-auto rounded-[40px] p-5 sm:p-6 md:p-10 bg-gradient-to-br ${item.bg} shadow-2xl transition-all duration-700`}
      >
        <div className="grid md:grid-cols-3 gap-8 min-h-[540px] items-center">
          {/* LEFT */}
          <div className="h-full flex flex-col justify-between">
            <p className="text-sm uppercase tracking-[3px] text-white/80 font-semibold">
              New Arrival 2026
            </p>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Hear Beyond <br /> Limits
            </h1>

            <p className="text-white/90 text-lg max-w-sm leading-8">
              Deep bass, crystal-clear vocals and unmatched comfort.
            </p>
          </div>

          {/* CENTER */}
          <div className="flex flex-col items-center justify-center">
            <img
              src={item.image}
              alt="Headphone"
              className="w-[320px] h-[320px] object-contain drop-shadow-2xl hover:scale-105 transition duration-500"
            />

            <div className="flex gap-4 mt-8">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  onClick={() => setActive(num)}
                  className={`w-12 h-12 rounded-full cursor-pointer transition duration-300 hover:scale-105 font-semibold transition ${
                    active === num
                      ? "bg-black text-white scale-110"
                      : "bg-white/80 text-black hover:bg-white"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="h-full flex flex-col justify-between items-start md:items-end text-right">
            {/* Top */}
            <p className="text-white/90 max-w-[240px] text-lg leading-8">
              {item.desc}
            </p>

            {/* Middle */}
            <div>
              <p className="text-sm uppercase tracking-wider text-white/80 font-semibold mb-2">
                Starting Price
              </p>

              <div className="flex items-end gap-3 md:justify-end">
                <span className="text-5xl font-bold text-white">
                  {item.price}
                </span>

                <span className="line-through text-white/70">
                  {item.oldPrice}
                </span>
              </div>
            </div>

            {/* Bottom */}
            <div className="flex items-center gap-4">
              <button className="w-11 h-11 rounded-full border cursor-pointer border-white text-white hover:bg-white hover:text-black transition">
                -
              </button>

              <span className="text-2xl font-semibold text-white">1</span>

              <button className="w-11 h-11 rounded-full border cursor-pointer border-white text-white hover:bg-white hover:text-black transition">
                +
              </button>

              <button className="ml-4 bg-black cursor-pointer transition duration-300 hover:scale-105 text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
