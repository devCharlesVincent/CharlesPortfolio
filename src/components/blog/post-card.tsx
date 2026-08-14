import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/lib/blog";

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group glow-border relative flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface/40"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-3">
          <Badge variant="accent">{post.category}</Badge>
          <span className="inline-flex items-center gap-1 text-xs text-muted-2">
            <Clock className="h-3 w-3" /> {post.readingTime}
          </span>
        </div>
        <h3 className="font-display text-lg font-semibold leading-snug">{post.title}</h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">{post.excerpt}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-2">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </time>
          <ArrowUpRight className="h-4 w-4 text-accent-cyan transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
