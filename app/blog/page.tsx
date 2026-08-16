import Link from "next/link";
import { Calendar } from "lucide-react";
import { getPublishedPosts, estimateReadingTime } from "@/lib/blog";

export const metadata = {
  title: "Blog",
  description:
    "Travel tips, guides, and news about Jackson Hole transportation, airport transfers, ski resorts, and Grand Teton National Park.",
};

export const revalidate = 60;

export default function BlogPage() {
  const posts = getPublishedPosts();

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
              Blog
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-6">
              Jackson Hole Travel Guides &amp; News
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Tips and guides for getting around Jackson Hole, Grand Teton, and the surrounding areas.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          {posts.length === 0 ? (
            <div className="max-w-2xl mx-auto text-center text-gray-600">
              <p>No articles published yet. Check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
                >
                  {post.coverImage && (
                    <div
                      className="h-48 bg-cover bg-center"
                      style={{ backgroundImage: `url('${post.coverImage}')` }}
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                      <Calendar className="w-4 h-4" />
                      <time dateTime={post.createdAt}>
                        {new Date(post.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                      <span>&middot;</span>
                      <span>{estimateReadingTime(post.content)} min read</span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
