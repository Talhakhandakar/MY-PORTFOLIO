import Footer from "../components/footer";
import Navbar from "../components/Navbar";
import Link from "next/link";
import { blogPosts } from "../data/blog";

export default function BlogPage() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen font-sans">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Blog
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Thoughts, insights, and stories about design, development, and everything in between.
          </p>
        </header>

        <div className="space-y-12">
          {blogPosts.map((post) => (
            <article key={post.slug} className="group border-b border-gray-200 pb-12 last:border-0">
              <div className="flex flex-col space-y-4">
                <div className="flex items-center space-x-3 text-sm font-medium">
                  <time className="text-gray-500">{post.date}</time>
                  <span className="text-gray-300">|</span>
                  <div className="flex gap-2">
                    {post.categories.map((cat) => (
                      <span key={cat} className="text-teal-600 hover:text-teal-700 transition-colors cursor-pointer">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-teal-600 transition-colors duration-300 leading-tight">
                    {post.title}
                  </h2>
                </Link>

                <p className="text-gray-600 text-lg leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700 transition-colors group/link"
                  >
                    Read full article
                    <svg
                      className="ml-2 w-4 h-4 transform group-hover/link:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
