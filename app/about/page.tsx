export const metadata = {
  title: "About | AspirantHub",
  description: "A student-first government exam companion focused on clarity and trust."
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 pb-16 pt-8">
      <div className="h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500" />
      <h1 className="text-3xl font-semibold text-slate-900">About AspirantHub</h1>
      <p className="text-base text-slate-700">
        AspirantHub is built for students who want clear answers on eligibility, timelines, and official resources.
        We focus on transparency, avoid hype, and keep your data on your device. No authentication or payments are
        required for the current experience.
      </p>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Principles</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
          <li>Student-first language and transparent rules.</li>
          <li>Official sources and realistic sample data where needed.</li>
          <li>Fast, server-rendered pages for easy access on any device.</li>
          <li>Future-ready for alerts, reminders, and application planning.</li>
        </ul>
      </div>
    </main>
  );
}
