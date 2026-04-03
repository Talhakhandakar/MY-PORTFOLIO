import Footer from "../components/footer";
import Navbar from "../components/Navbar";
import { worksData } from "../data/works";

export default function WorksPage() {
  const works = worksData;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            Selected <span className="text-teal-600">Works</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            A collection of projects where design meets functionality. Explore my recent work in dashboard design, illustration, and web development.
          </p>
        </div>

        <div className="flex flex-col gap-16">
          {works.map((work, index) => (
            <div
              key={index}
              className="group flex flex-col md:flex-row gap-8 items-center border-b border-gray-100 pb-16 last:border-0"
            >
              <div className="w-full md:w-2/5 overflow-hidden rounded-2xl shadow-sm group-hover:shadow-xl transition-all duration-500 ease-out">
                <div className="aspect-[4/3] bg-gray-50 overflow-hidden">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                </div>
              </div>

              <div className="w-full md:w-3/5 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="bg-gray-900 text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider">
                    {work.year}
                  </span>
                  <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest">
                    {work.category}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-teal-600 transition-colors duration-300 cursor-pointer">
                  {work.title}
                </h3>

                <p className="text-gray-600 leading-relaxed text-base line-clamp-3 md:line-clamp-none">
                  {work.description}
                </p>

                <div className="pt-2">
                  <button className="flex items-center gap-2 text-sm font-bold text-gray-900 group/btn">
                    <span>View Project</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
