import { BlogPost } from "@/components/BlogCard";

export const blogPosts: BlogPost[] = [
  {
    slug: "age-eligibility-checklist",
    title: "Age eligibility checklist for SSC, UPSC, Banking, and Railways",
    summary: "A simple checklist to verify your DOB against cutoff dates for major government exams.",
    lastUpdated: "2024-08-15",
    relatedExams: ["SSC CGL", "UPSC CSE", "IBPS PO"]
  },
  {
    slug: "plan-your-application-window",
    title: "How to plan your application window without missing deadlines",
    summary: "Track cutoff dates, buffer time for documents, and when to start mock tests.",
    lastUpdated: "2024-08-10",
    relatedExams: ["SSC CHSL", "RRB NTPC"]
  },
  {
    slug: "category-wise-relaxations",
    title: "Category-wise relaxations: what changes and what stays the same",
    summary: "Understand how GEN/OBC/SC/ST age limits differ and why cutoff dates matter.",
    lastUpdated: "2024-08-05",
    relatedExams: ["SBI PO", "IBPS Clerk"]
  }
];
