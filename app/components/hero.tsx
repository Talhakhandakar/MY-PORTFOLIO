/* eslint-disable @next/next/no-img-element */
export default function Hero() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-20">
        {/* Left Side - Content */}
        <div className="max-w-2xl text-center md:text-left">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#21243D] leading-tight tracking-tight">
            Hi, I am Talha,
            <br />
            Creative Technologist
          </h1>

          <p className="mt-6 text-[#21243D] text-base md:text-lg leading-relaxed max-w-lg">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
            sint. Velit officia consequat duis enim velit mollit. Exercitation
            veniam consequat sunt nostrud amet.
          </p>

          <button className="mt-8 inline-block rounded-sm bg-teal-600 px-8 py-3 text-white text-lg font-medium hover:bg-teal-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            Download Resume
          </button>
        </div>

        {/* Right Side - Image */}
        <div className="relative shrink-0">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-[#EDF7FA] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
            <img
              src="/profile.jpg"
              alt="Talha"
              className="w-full h-full object-cover object-top transform scale-125"
            />
          </div>
        </div>
      </div>
    </section>
  );
}


