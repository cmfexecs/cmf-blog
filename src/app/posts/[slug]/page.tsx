import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { SiteHeader } from "@/components/SiteHeader";
import { ImageCarousel } from "@/components/ImageCarousel";
import { getVideoEmbedUrl } from "@/lib/embed";
import { sanitizePostContent } from "@/lib/sanitize";
import type { Post } from "@/lib/types";

type Props = {
  params: Promise<{ slug: string }>;
};

async function getPost(slug: string): Promise<Post | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  return data ? { ...data, images: data.images ?? [], author: data.author ?? null } : null;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const description = post.content
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .slice(0, 160)
    .trim();

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `/posts/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description,
      type: "article",
      publishedTime: post.created_at,
      images: [{ url: post.images[0] || "/cmf-logo.jpeg" }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [post.images[0] || "/cmf-logo.jpeg"],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const videoEmbedUrl = post.video_url ? getVideoEmbedUrl(post.video_url) : null;

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://blog.chicanomusicfestival.com";

  const postJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.created_at,
    image: post.images[0] || `${siteUrl}/cmf-logo.jpeg`,
    description: post.content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 300),
    mainEntityOfPage: `${siteUrl}/posts/${post.slug}`,
    author: {
      "@type": "Person",
      name: post.author || "Chicano Music Festival",
    },
    publisher: {
      "@type": "Organization",
      name: "Chicano Music Festival",
      url: "https://chicanomusicfestival.com",
    },
  };

  return (
    <div className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd) }}
      />
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
        <article className="panel rounded-lg p-6 sm:p-10">
          <header className="mb-8">
            <time
              dateTime={post.created_at}
              className="font-heading text-xs uppercase tracking-widest text-gold"
            >
              {new Date(post.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <h1 className="text-glow font-heading mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
              {post.title}
            </h1>
            {post.author && (
              <p className="mt-1 font-heading text-xs uppercase tracking-widest text-muted">
                by {post.author}
              </p>
            )}
          </header>

          <div className="mb-8 space-y-4">
            {post.images.length > 0 && (
              <ImageCarousel images={post.images} alt={post.title} />
            )}

            {videoEmbedUrl && (
              <div className="media-video-wrap">
                <iframe
                  src={videoEmbedUrl}
                  title={post.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            )}

            {post.audio_url && (
              <audio controls src={post.audio_url} className="w-full" />
            )}
          </div>

          <div
            className="prose-cmf"
            dangerouslySetInnerHTML={{
              __html: sanitizePostContent(post.content),
            }}
          />

          <div className="mt-10 border-t border-border pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-widest text-muted hover:text-gold transition-colors"
            >
              ← Back to Updates
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
