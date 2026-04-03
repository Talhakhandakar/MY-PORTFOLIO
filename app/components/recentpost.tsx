import Link from "next/link";

export default function RecentPost() {
  return (
    <section className="bg-[#EDF7FA] py-8 px-4 sm:px-6 lg:px-8 -mt-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-normal text-gray-900">Recent posts</h2>

          <Link
            href="/blog"
            className="text-sm text-teal-500 hover:text-teal-600 transition-colors"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <article className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">
              Making a design system from scratch
            </h3>

            <div className="flex items-center gap-4 mb-4 text-sm">
              <time className="text-gray-900">12 Feb 2020</time>
              <span className="text-gray-400">|</span>
              <div className="text-gray-600">Design, Pattern</div>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
              Exercitation veniam consequat sunt nostrud amet.
            </p>
          </article>

          <article className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">
              Creating pixel perfect icons in Figma
            </h3>

            <div className="flex items-center gap-4 mb-4 text-sm">
              <time className="text-gray-900">12 Feb 2020</time>
              <span className="text-gray-400">|</span>
              <div className="text-gray-600">Figma, Icon Design</div>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
              Exercitation veniam consequat sunt nostrud amet.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
