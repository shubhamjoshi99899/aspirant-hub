export const blogContent: Record<
  string,
  {
    title: string;
    body: string[];
    lastUpdated: string;
    relatedExams: string[];
  }
> = {
  "age-eligibility-checklist": {
    title: "Age eligibility checklist for SSC, UPSC, Banking, and Railways",
    lastUpdated: "2024-08-15",
    relatedExams: ["SSC CGL", "UPSC CSE", "IBPS PO"],
    body: [
      "Cutoff dates decide how your age is calculated. Always check the official notification for the exact date.",
      "Count completed years first. If you are on the exact maximum age, make sure you do not exceed zero months beyond the limit.",
      "Keep a calendar of application windows and cutoff dates so you can plan documents and attempts without last-minute stress.",
      "If you are close to the limit, avoid waiting for the next cycle. Apply in the current open window if you meet the criteria."
    ]
  },
  "plan-your-application-window": {
    title: "How to plan your application window without missing deadlines",
    lastUpdated: "2024-08-10",
    relatedExams: ["SSC CHSL", "RRB NTPC"],
    body: [
      "Track three dates: notification release, application deadline, and cutoff date for age calculation.",
      "Buffer at least a week for document scans, photos, and category certificates if applicable.",
      "Use reminders for admit card downloads and mock test schedules so preparation aligns with the timeline."
    ]
  },
  "category-wise-relaxations": {
    title: "Category-wise relaxations: what changes and what stays the same",
    lastUpdated: "2024-08-05",
    relatedExams: ["SBI PO", "IBPS Clerk"],
    body: [
      "Age relaxations vary by exam, but GEN/OBC/SC/ST caps are clearly listed in notifications.",
      "When comparing exams, note both the maximum age and the cutoff date. A later cutoff can help you stay eligible longer.",
      "Always keep category certificates updated; missing documents can lead to rejection even if you meet age limits."
    ]
  }
};
