import React from "react";

const socials = ["IG", "X", "GH", "IN"];

const Footer = () => {
  return (
    <footer className="px-4 md:px-8 pb-10">
      <div className="max-w-7xl mx-auto rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 md:p-10">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-white">PulseBeat</h2>
            <p className="text-white/60 mt-3 leading-7">
              Premium audio crafted for people who love immersive sound and
              modern style.
            </p>
          </div>

          {/* Links */}
          <div className="text-center">
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <div className="flex justify-center gap-6 text-white/70">
              <span className="hover:text-white cursor-pointer">Home</span>
              <span className="hover:text-white cursor-pointer">Products</span>
              <span className="hover:text-white cursor-pointer">About</span>
            </div>
          </div>

          {/* Socials */}
          <div className="flex md:justify-end justify-center gap-3">
            {socials.map((item, i) => (
              <div
                key={i}
                className="w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-black transition cursor-pointer font-semibold"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center text-white/50 text-sm">
          © 2026 PulseBeat. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
