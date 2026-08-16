import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ArrowLeft } from "lucide-react";
import { getPublishedPosts, getPostBySlug, estimateReadingTime } from "@/lib/blog";
import { markdownToHtml } from "@/lib/markdown";
import type { Metadata } from "next";

const siteUrl = "https://www.jacksonholetransfer.com";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = getPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${siteUrl}/blog/${post.slug}`,
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) {
    notFound();
  }

  const contentHtml = await markdownToHtml(post.content);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage ? [post.coverImage] : undefined,
    datePublished: post.createdAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Organization",
      name: "Jackson Hole Taxi Service",
    },
    publisher: {
      "@type": "Organization",
      name: "Jackson Hole Taxi Service",
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-24">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition-colors text-sm font-semibold mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-2 text-gray-300 text-sm">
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
          </div>
        </div>
      </section>

      {post.coverImage && (
        <div
          className="h-72 md:h-96 bg-cover bg-center"
          style={{ backgroundImage: `url('${post.coverImage}')` }}
        />
      )}

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <article
            className="max-w-3xl mx-auto prose prose-lg prose-blue"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          <div className="max-w-3xl mx-auto mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Link
              href="/blog"
              className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
            >
              &larr; More Articles
            </Link>
            <Link
              href="/booking"
              className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all"
            >
              Book a Ride
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
