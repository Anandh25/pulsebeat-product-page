import React from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Arjun K",
    role: "Music Producer",
    text: "The bass is insane and the comfort is next level. I use it for hours every day.",
  },
  {
    name: "Priya S",
    role: "Designer",
    text: "Premium look, amazing battery life and super clean sound quality.",
  },
  {
    name: "Rahul M",
    role: "Developer",
    text: "Fast pairing, solid ANC and beautiful design. Worth every rupee.",
  },
];

const Testimonials = () => {
  return (
    <section className="px-4 md:px-8 py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-white/60 uppercase tracking-[5px] text-sm mb-3">
            Loved by Users
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-white">
            What People Say
          </h2>

          <p className="text-white/60 mt-4 max-w-2xl mx-auto text-lg leading-8">
            Real feedback from people who use PulseBeat every day.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-7">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-7 hover:-translate-y-2 transition duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 text-yellow-400 mb-5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} fill="currentColor" />
                ))}
              </div>

              {/* Review */}
              <p className="text-white/75 leading-8 mb-6">"{item.text}"</p>

              {/* User */}
              <div>
                <h3 className="text-white font-semibold text-lg">
                  {item.name}
                </h3>
                <p className="text-white/50 text-sm">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
