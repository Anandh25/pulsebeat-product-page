import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

const App = () => {
  const [active, setActive] = useState(1);

  const ambientBg = {
    1: "from-[#140707] via-[#2a0f12] to-[#0b0b0f]",
    2: "from-[#06111f] via-[#0c2340] to-[#0b0b0f]",
    3: "from-[#071410] via-[#103328] to-[#0b0b0f]",
  };

  const blurGlow = {
    1: "bg-red-500/25",
    2: "bg-blue-500/25",
    3: "bg-emerald-500/25",
  };

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 },
    );

    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`min-h-screen relative overflow-hidden bg-gradient-to-br ${ambientBg[active]} transition-all duration-700`}
    >
      {/* Ambient Blur */}
      <div className="absolute inset-0 backdrop-blur-[20px]" />

      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute top-[-100px] left-[-100px] w-[420px] h-[420px] rounded-full blur-[140px] ${blurGlow[active]} transition-all duration-700`}
        />
        <div
          className={`absolute bottom-[-140px] right-[-100px] w-[520px] h-[520px] rounded-full blur-[160px] ${blurGlow[active]} transition-all duration-700`}
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <div className="reveal">
          <Hero active={active} setActive={setActive} />
        </div>
        <div className="reveal">
          <Features />
        </div>
        <div className="reveal">
          <Testimonials />
        </div>
        <div className="reveal">
          <CTA />
        </div>
        <div className="reveal">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default App;
