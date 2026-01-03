import Link from "next/link";

const navLinks = [
  { href: "/exams", label: "Exams" },
  { href: "/resources", label: "Resources" },
  { href: "/blogs", label: "Blogs" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "About" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold text-slate-900">
          AspirantHub
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-4 text-sm font-semibold text-slate-700">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-lg px-2 py-1 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
