import Footer from "../../components/footer";
import Navbar from "../../components/Navbar";
import Link from "next/link";
import { blogPosts } from "../../data/blog";
import { notFound } from "next/navigation";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    return (
        <div className="bg-[#FAFAFA] min-h-screen font-sans">
            <Navbar />
            <main className="max-w-4xl mx-auto px-6 py-16 md:py-24">
                <div className="mb-12">
                    <Link
                        href="/blog"
                        className="inline-flex items-center text-teal-600 font-medium hover:text-teal-700 transition-colors group"
                    >
                        <svg
                            className="mr-2 w-4 h-4 transform group-hover:-translate-x-1 transition-transform"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to blog
                    </Link>
                </div>

                <article>
                    <header className="mb-12">
                        <div className="flex items-center space-x-3 text-sm font-medium mb-6">
                            <time className="text-gray-500">{post.date}</time>
                            <span className="text-gray-300">|</span>
                            <div className="flex gap-2">
                                {post.categories.map((cat) => (
                                    <span key={cat} className="text-teal-600">
                                        {cat}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 tracking-tight leading-tight">
                            {post.title}
                        </h1>
                    </header>

                    <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
                        <p className="text-xl text-gray-600 font-medium italic mb-8 border-l-4 border-teal-500 pl-6">
                            {post.excerpt}
                        </p>

                        <div className="whitespace-pre-wrap">
                            {post.content}
                        </div>
                    </div>
                </article>
            </main>
            <Footer />
        </div>
    );
}
