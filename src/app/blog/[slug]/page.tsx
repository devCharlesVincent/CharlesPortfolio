import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { mdxComponents } from "@/components/blog/mdx-components";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.cover] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="relative mx-auto max-w-3xl px-6 pb-28 pt-40">
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to blog
      </Link>

      <div className="mb-4 flex items-center gap-3">
        <Badge variant="accent">{post.category}</Badge>
        <span className="inline-flex items-center gap-1 text-xs text-muted-2">
          <Clock className="h-3 w-3" /> {post.readingTime}
        </span>
      </div>

      <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
        {post.title}
      </h1>
      <time dateTime={post.date} className="mt-4 block text-sm text-muted-2">
        {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
      </time>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl">
        <Image src={post.cover} alt={post.title} fill className="object-cover" priority />
      </div>

      <div className="mt-10">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>
    </article>
  );
}
