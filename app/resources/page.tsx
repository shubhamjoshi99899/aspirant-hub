import { ResourceCard } from "@/components/ResourceCard";
import { resources } from "@/data/resources";

export const metadata = {
  title: "Resources | Official links and free materials",
  description: "Trusted resources grouped by exam family. No coaching ads, only official links and free materials."
};

const grouped = resources.reduce<Record<string, typeof resources>>((acc, item) => {
  acc[item.examFamily] = acc[item.examFamily] ? [...acc[item.examFamily], item] : [item];
  return acc;
}, {});

export default function ResourcesPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 pb-16 pt-8">
      <header className="space-y-3">
        <div className="h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">Resources</p>
        <h1 className="text-3xl font-semibold text-slate-900">Official links and trusted resources</h1>
        <p className="max-w-3xl text-base text-slate-700">
          Handpicked links to notifications, syllabi, and previous papers. We avoid coaching promotions and keep the list concise.
        </p>
      </header>

      {Object.entries(grouped).map(([family, items]) => (
        <section key={family} className="space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900">{family}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((resource) => (
              <ResourceCard key={resource.url} resource={resource} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
