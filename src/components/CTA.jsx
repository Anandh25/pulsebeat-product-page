import React from "react";

const CTA = () => {
  return (
    <section className="px-4 md:px-8 py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl px-8 md:px-16 py-12 md:py-16 text-center overflow-hidden relative">
          {/* Soft Glow */}
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-white/10 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-white/10 blur-3xl rounded-full"></div>

          <div className="relative z-10">
            <p className="text-white/60 uppercase tracking-[5px] text-sm mb-4">
              Ready to Upgrade?
            </p>

            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Hear Every Beat <br className="hidden md:block" />
              Like Never Before
            </h2>

            <p className="text-white/65 mt-5 max-w-2xl mx-auto text-lg leading-8">
              Experience premium sound, all-day comfort and modern design with
              PulseBeat.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:scale-105 transition">
                Buy Now
              </button>

              <button className="border border-white/20 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition">
                Explore More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
