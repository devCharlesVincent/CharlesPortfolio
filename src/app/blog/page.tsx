import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { BlogGrid } from "@/components/blog/blog-grid";
import { getAllPosts, getAllCategories } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on frontend, mobile, and shipping real software projects.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-28 pt-40">
      <SectionHeading
        eyebrow="Blog"
        title="Writing on code, design & building things"
        description="Longer-form notes than the portfolio front page has room for."
      />
      <BlogGrid posts={posts} categories={categories} />
    </div>
  );
}
