import { ResourceLink } from "@/components/ResourceCard";

export const resources: ResourceLink[] = [
  {
    title: "SSC notifications and updates",
    url: "https://ssc.nic.in/",
    description: "Official SSC portal for notifications, apply links, and candidate instructions.",
    type: "Notification",
    examFamily: "SSC"
  },
  {
    title: "SSC CGL syllabus (PDF)",
    url: "https://ssc.nic.in/SSCFileServer/PortalManagement/UploadedFiles/Syllabus_CGL.pdf",
    description: "Latest SSC CGL syllabus issued by the Staff Selection Commission.",
    type: "Syllabus",
    examFamily: "SSC"
  },
  {
    title: "UPSC annual calendar",
    url: "https://upsc.gov.in/exams-related-info/annual-calendar",
    description: "UPSC annual exam timetable for CSE and CDS with tentative dates.",
    type: "Notification",
    examFamily: "UPSC"
  },
  {
    title: "UPSC CSE syllabus (GS)",
    url: "https://upsc.gov.in/exams/syllabus-detail",
    description: "Syllabus outline for UPSC Civil Services Examination.",
    type: "Syllabus",
    examFamily: "UPSC"
  },
  {
    title: "IBPS recruitment portal",
    url: "https://www.ibps.in/",
    description: "Official IBPS site for PO and Clerk notifications and application links.",
    type: "Notification",
    examFamily: "BANKING"
  },
  {
    title: "IBPS PO previous year papers",
    url: "https://www.ibps.in/?page_id=2963",
    description: "Archive of previous year papers for IBPS PO.",
    type: "Previous Papers",
    examFamily: "BANKING"
  },
  {
    title: "SBI careers",
    url: "https://sbi.co.in/web/careers",
    description: "SBI official careers page for PO notifications and details.",
    type: "Notification",
    examFamily: "BANKING"
  },
  {
    title: "RRB official portal",
    url: "https://indianrailways.gov.in",
    description: "Railway Recruitment Board updates for NTPC and Group D.",
    type: "Notification",
    examFamily: "RAILWAYS"
  },
  {
    title: "Railways previous year papers (free)",
    url: "https://rrbcdg.gov.in/",
    description: "Official links to sample and previous question papers.",
    type: "Previous Papers",
    examFamily: "RAILWAYS"
  }
];
