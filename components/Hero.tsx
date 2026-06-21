export default function Hero() {
  return (
    <section className="bg-[#F6F1E9] min-h-screen flex items-center justify-center px-16 py-20">
      <div className="max-w-7xl w-full flex items-center justify-between gap-24">
        
        {/* LEFT CONTENT */}
        <div className="max-w-xl">
          <p className="text-[#C6925C] uppercase tracking-[3px] text-sm mb-6 font-sans">
            Digital Marketing Agency
          </p>

          <h1 className="text-[72px] leading-[82px] text-[#18392B] mb-8">
            We Build Powerful Brands Online
          </h1>

          <p className="text-gray-600 text-lg leading-8 mb-10">
            Helping businesses grow with premium social media handling,
            branding, content creation, and digital marketing strategies.
          </p>

          {/* BUTTONS */}
          <div className="flex items-center gap-6 mt-10">
            <button className="bg-[#18392B] text-white min-w-[170px] h-[54px] rounded-full text-[16px] font-medium hover:bg-[#224a37] transition-all duration-300 shadow-md">
              Get Started
            </button>

            <button className="bg-transparent border border-[#18392B] text-[#18392B] min-w-[170px] h-[54px] rounded-full text-[16px] font-medium hover:bg-[#18392B] hover:text-white transition-all duration-300">
              View Services
            </button>
          </div>
        </div>

        {/* RIGHT VISUAL */}
<div className="relative w-[520px] h-[520px] flex items-center justify-center">

  {/* MAIN GLOW */}
  <div className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-br from-[#0E6B47] via-[#0B3D2E] to-[#041E17] blur-[20px] opacity-95"></div>

  {/* BIG GLASS CARD */}
  <div className="relative z-10 w-[340px] h-[340px] rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.18)]">

    <h2 className="text-white text-[58px] leading-[64px] text-center font-light tracking-[-2px]">

      Modern
      <br />

      Digital
      <br />

      Agency

    </h2>

  </div>

  {/* FLOATING PROJECT CARD */}
<div className="absolute bottom-14 left-6 z-30 bg-white/12 backdrop-blur-xl border border-white/10 rounded-[22px] px-7 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.15)]">

  <h3 className="text-green-950 text-[34px] leading-none font-light">
    150+
  </h3>

  <p className="text-green-950 text-sm mt-2 whitespace-nowrap">
    Projects Completed
  </p>

</div>

{/* FLOATING CLIENT CARD */}
<div className="absolute top-14 right-6 z-30 bg-white/12 backdrop-blur-xl border border-white/10 rounded-[22px] px-7 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.15)]">

  <h3 className="text-green-950 text-[34px] leading-none font-light">
    98%
  </h3>

  <p className="text-green-950 text-sm mt-2 whitespace-nowrap">
    Client Satisfaction
  </p>

</div>

</div>
      </div>
    </section>
  );
}