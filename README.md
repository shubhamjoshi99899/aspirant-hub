# Government Exam Eligibility Planner

Student-first Next.js app (App Router, TypeScript, Tailwind) for a complete exam companion: discover exams, check eligibility, browse resources, read guidance blogs, and preview communities. Age rules follow official cutoff dates, and profile data stays on the device.

## What the app does
- Calculates age against each exam&apos;s cutoff date with category-wise maximum limits (GEN/OBC/SC/ST).
- Lists eligible exams instantly when a DOB + category is provided, with filters by family and status.
- Saves a local profile (DOB, category) to auto-fill calculators on every exam page.
- Generates server-rendered, SEO-friendly eligibility pages per exam with age tables and calculators.

## How eligibility is calculated
1. Compute exact years and months between the date of birth and the exam&apos;s cutoff date.
2. Compare against the maximum allowed for the selected category.
3. Eligible if the years are below the limit, or exactly equal with zero extra months.
4. Reason codes: `WITHIN_LIMIT` or `OVER_AGE`.

## Project structure
```
app/
  layout.tsx                   # Global layout with header/footer
  page.tsx                     # Home (aspirant dashboard)
  exams/                       # Exam listing + hub + subsections
    page.tsx                   # All exams
    [examId]/                  # Exam hub and SEO subpages
      page.tsx                 # Overview hub
      eligibility/             # Calculator + age table
      syllabus/                # Syllabus overview
      exam-pattern/            # Pattern overview
      resources/               # Official links
      faqs/                    # Common questions
  blogs/                       # Guidance articles + detail pages
  resources/                   # Global resource listing
  community/                   # Read-only community previews
  api/explain/route.ts         # Optional explanation endpoint
components/                    # Header, footer, cards, calculators, tables
lib/                           # Age + eligibility logic, exam registry helpers
data/exams/index.json          # Registry of supported exams and limits
data/blogs/*                   # Blog metadata and content
data/resources/*               # Resource links
```

## Running locally
1. Install dependencies (Node 18+ recommended):
   ```bash
   npm install
   npm run dev
   ```
2. Open http://localhost:3000 to use the calculators.

## Disclaimer
This tool follows published age limits and cutoff dates but is for guidance only. Always verify with the official notification for your exam; the final decision rests with the conducting body.
