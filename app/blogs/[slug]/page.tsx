import Link from "next/link";
import { notFound } from "next/navigation";
import { blogContent } from "@/data/blogs/content";

export function generateStaticParams() {
  return Object.keys(blogContent).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogContent[params.slug];
  if (!post) {
    return {
      title: "Blog",
      description: "Guidance for government exam aspirants."
    };
  }

  return {
    title: `${post.title} | Aspirant guidance`,
    description: post.body[0],
    openGraph: {
      title: post.title,
      description: post.body[0]
    }
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogContent[params.slug];
  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 pb-16 pt-8">
      <header className="space-y-2">
        <div className="h-1 w-16 rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">Guidance</p>
        <h1 className="text-3xl font-semibold text-slate-900">{post.title}</h1>
        <p className="text-sm text-slate-600">Last updated: {post.lastUpdated}</p>
      </header>

      <article className="prose prose-slate max-w-none">
        {post.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Related exams</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {post.relatedExams.map((exam) => (
            <span key={exam} className="rounded-full bg-slate-50 px-3 py-1 text-sm text-slate-700">
              {exam}
            </span>
          ))}
        </div>
      </section>

      <Link href="/blogs" className="text-sm font-semibold text-primary-700 hover:underline">
        Back to blogs
      </Link>
    </main>
  );
}
