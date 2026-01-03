export interface ResourceLink {
  title: string;
  url: string;
  description: string;
  type: "Notification" | "Syllabus" | "Previous Papers" | "Preparation";
  examFamily: string;
}

export function ResourceCard({ resource }: { resource: ResourceLink }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary-700">{resource.examFamily}</p>
          <h3 className="text-base font-semibold text-slate-900">{resource.title}</h3>
          <p className="text-sm text-slate-700">{resource.description}</p>
        </div>
        <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
          {resource.type}
        </span>
      </div>
      <a
        href={resource.url}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex text-sm font-semibold text-primary-700 hover:underline"
      >
        Open link
      </a>
    </div>
  );
}
