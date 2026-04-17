import React from "react";
import {
  Headphones,
  BatteryFull,
  Zap,
  Volume2,
  Bluetooth,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: <Headphones size={30} />,
    title: "Noise Cancellation",
    desc: "Block distractions and enjoy immersive sound anywhere.",
  },
  {
    icon: <BatteryFull size={30} />,
    title: "40Hr Battery",
    desc: "Long-lasting battery built for all-day listening.",
  },
  {
    icon: <Zap size={30} />,
    title: "Fast Charging",
    desc: "Hours of playback with just a few minutes charge.",
  },
  {
    icon: <Volume2 size={30} />,
    title: "Deep Bass Audio",
    desc: "Powerful bass with crystal clear vocals and details.",
  },
  {
    icon: <Bluetooth size={30} />,
    title: "Bluetooth 5.3",
    desc: "Stable connection with fast pairing and low latency.",
  },
  {
    icon: <ShieldCheck size={30} />,
    title: "Premium Comfort",
    desc: "Soft cushions designed for long listening sessions.",
  },
];

const Features = () => {
  return (
    <section className="px-4 md:px-8 py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-white/60 uppercase tracking-[5px] text-sm mb-3">
            Why Choose PulseBeat
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Premium Features
          </h2>

          <p className="text-white/60 mt-4 max-w-2xl mx-auto text-lg leading-8">
            Crafted for listeners who expect performance, comfort and style in
            one device.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {features.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-7 overflow-hidden hover:-translate-y-2 transition-all duration-300"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>

              {/* Icon */}
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-5 group-hover:scale-110 transition">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="relative z-10 text-xl font-semibold text-white mb-3">
                {item.title}
              </h3>

              {/* Desc */}
              <p className="relative z-10 text-white/65 leading-7">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
