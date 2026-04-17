import Link from "next/link";

const blogPosts = [
  {
    id: "1",
    title: "Essential Tips for Your First Umrah Journey",
    excerpt: "Prepare spiritually and practically for your Umrah pilgrimage with these comprehensive tips.",
    date: "2024-01-15",
    readTime: "5 min read"
  },
  {
    id: "2",
    title: "Best Time to Perform Umrah: Seasonal Guide",
    excerpt: "Discover the optimal times to visit Makkah and Madinah based on weather and crowd conditions.",
    date: "2024-01-10",
    readTime: "4 min read"
  },
  {
    id: "3",
    title: "Understanding Umrah Rituals: A Complete Guide",
    excerpt: "Learn about the sacred rituals of Umrah and their spiritual significance.",
    date: "2024-01-05",
    readTime: "7 min read"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Umrah Travel Blog
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Insights, tips, and guides for your spiritual journey
          </p>
        </div>

        <div className="space-y-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                <span>{new Date(post.date).toLocaleDateString()}</span>
                <span className="mx-2">•</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                <Link href={`/blog/${post.id}`} className="hover:text-emerald-600">
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {post.excerpt}
              </p>
              <Link
                href={`/blog/${post.id}`}
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}