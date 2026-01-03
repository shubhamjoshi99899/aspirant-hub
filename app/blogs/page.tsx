import { BlogCard } from "@/components/BlogCard";
import { blogPosts } from "@/data/blogs/posts";

export const metadata = {
  title: "Blogs | Guidance for government exam aspirants",
  description: "Clarity-focused guidance on eligibility, timelines, and common mistakes across SSC, UPSC, Banking, and Railways."
};

export default function BlogsPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 pb-16 pt-8">
      <header className="space-y-3">
        <div className="h-1 w-16 rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">Blogs</p>
        <h1 className="text-3xl font-semibold text-slate-900">Guidance for aspirants</h1>
        <p className="max-w-3xl text-base text-slate-700">
          Short, practical articles that focus on eligibility clarity, timelines, and preparation hygiene. No hype.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {blogPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </main>
  );
}
