import Link from "next/link";

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  lastUpdated: string;
  relatedExams: string[];
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-primary-700">Guidance</p>
        <h3 className="text-lg font-semibold text-slate-900">{post.title}</h3>
        <p className="text-sm text-slate-700">{post.summary}</p>
        <p className="text-xs text-slate-500">Last updated: {post.lastUpdated}</p>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <div className="flex flex-wrap gap-2 text-xs text-slate-600">
          {post.relatedExams.map((exam) => (
            <span key={exam} className="rounded-full bg-slate-50 px-3 py-1">
              {exam}
            </span>
          ))}
        </div>
        <Link
          href={`/blogs/${post.slug}`}
          className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
        >
          Read
        </Link>
      </div>
    </article>
  );
}
