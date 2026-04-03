/* eslint-disable @next/next/no-img-element */

export default function FeaturedWorks() {
  return (
    <div className="bg-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-2xl font-normal text-gray-900 mb-8">
          Featured works
        </h1>

        <div className="space-y-8">
          <article className="flex flex-col md:flex-row gap-6 border-b border-gray-300 pb-8">
            <div className="md:w-64 w-full h-40 rounded-md overflow-hidden bg-gray-100 shrink-0">
              <img
                src="https://miro.medium.com/v2/resize:fit:1400/1*rQ3d_dKG7V2JhX8SrUjs6g.png"
                alt="Designing Dashboards"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Designing Dashboards
              </h2>

              <div className="flex items-center gap-4 mb-3">
                <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  2020
                </span>
                <span className="text-gray-500">Dashboard</span>
              </div>

              <p className="text-gray-600 leading-relaxed">
                Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                amet sint. Velit officia consequat duis enim velit mollit.
                Exercitation veniam consequat sunt nostrud amet. Duis aute irure
                dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur.
              </p>
            </div>
          </article>

          <article className="flex flex-col md:flex-row gap-6 border-b border-gray-300 pb-8">
            <div className="md:w-64 w-full h-40 rounded-md overflow-hidden bg-gray-100 shrink-0">
              <img
                src="https://creator.nightcafe.studio/jobs/u6XPQQO69AFLQRD2dt4I/u6XPQQO69AFLQRD2dt4I--1--wb9e4.jpg"
                alt="Vibrant Portraits"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Vibrant Portraits of 2020
              </h2>

              <div className="flex items-center gap-4 mb-3">
                <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  2018
                </span>
                <span className="text-gray-500">Illustration</span>
              </div>

              <p className="text-gray-600 leading-relaxed">
                Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                amet sint. Velit officia consequat duis enim velit mollit.
                Exercitation veniam consequat sunt nostrud amet.
              </p>
            </div>
          </article>

          <article className="flex flex-col md:flex-row gap-6 border-b border-gray-300 pb-8">
            <div className="md:w-64 w-full h-40 rounded-md overflow-hidden bg-gray-100 shrink-0">
              <img
                src="https://cdn.dribbble.com/userupload/40307281/file/original-40f38d30bc5a6278a71a754c15efdfb5.png?resize=400x0"
                alt="Malayalam Typography"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                36 Days of Malayalam type
              </h2>

              <div className="flex items-center gap-4 mb-3">
                <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  2018
                </span>
                <span className="text-gray-500">Typography</span>
              </div>

              <p className="text-gray-600 leading-relaxed">
                Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                amet sint. Velit officia consequat duis enim velit mollit.
                Exercitation veniam consequat sunt nostrud amet.
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
