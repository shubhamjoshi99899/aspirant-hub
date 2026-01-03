import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-semibold text-slate-900">AspirantHub</p>
          <p className="text-xs text-slate-500">
            Student-first guidance for government exams. Always verify with official notifications.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/resources" className="hover:text-slate-900">
            Resources
          </Link>
          <Link href="/blogs" className="hover:text-slate-900">
            Blogs
          </Link>
          <Link href="/community" className="hover:text-slate-900">
            Community
          </Link>
          <Link href="/about" className="hover:text-slate-900">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
