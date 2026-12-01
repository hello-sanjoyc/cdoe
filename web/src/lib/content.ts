export type DownloadFile = { fileType: string; fileSize: string; fileUrl: string };
export type Notice = { id: string; title: string; category: string; publishedOn: string; description: string; files: DownloadFile[]; isNew?: boolean };
export type Programme = { id: string; name: string; level: string; duration: string; deliveryMode: string; imageUrl: string; imageAlt: string; description: string; cardDetails: { label: string; value: string }[]; admissionInstructions: { label: string; fileUrl: string }[] };
export type HeiDocument = { id: string; title: string; publishedOn: string; files: DownloadFile[] };

const file = (fileUrl: string, fileSize: string): DownloadFile => ({ fileUrl, fileSize, fileType: "PDF" });

export const notices: Notice[] = [
  ["0001", "SHEDULE OF M.Sc. COMPUTER SCIENCE SEMESTER-IV, EXAM-2026", "2026-07-10", "COMP.SC SEM-IV EXAM 2026. CANDIDATES WILL BE ABLE TO PRINT THEIR ADMIT CARD FOR THIS EXAM THROUGH THE STUDENT PORTAL.", "shedule-of-msc-computer-science-semester-iv-exam-2026.pdf", "1.6 MB"],
  ["0002", "SANSKRIT PCP NOTICE FOR PART-II, 3rd PHASE, SESSION: 2024-2026, (ONLY FOR BARDHAMAN CENTRE)", "2026-06-22", "SANSKRIT PCP NOTICE FOR PART-II, 3rd PHASE, SESSION: 2024-2026, (ONLY FOR BARDHAMAN CENTRE)", "sanskrit-pcp-notice-for-part-ii-3rd-phase-session-2024-2026-only-for-bardhaman-centre.pdf", "287 KB"],
  ["0003", "NOTICE REGARDING COMPUTER SCIENCE 4th SEMESTER PCP CLASSES (2024-2026)", "2026-06-09", "NOTICE REGARDING COMPUTER SCIENCE 4th SEMESTER PCP CLASSES (2024-2026)", "notice-regarding-computer-science-4th-semester-pcp-classes-2024-2026.pdf", "397 KB"],
  ["0004", "বাংলা দ্বিতীয় বর্ষের পারসোনাল কন্টাক্ট প্রোগ্রামের বিজ্ঞপ্তি (২০২৪-২০২৬)", "2026-06-08", "২০২৪-২০২৬ শিক্ষাবর্ষের বাংলা বিষয়ের দ্বিতীয় বর্ষের বর্ধমান সেন্টারের ছাত্র-ছাত্রীদের জন্য বিজ্ঞপ্তি।", "বাংলা-দ্বিতীয়-বর্ষের-পারসোনাল-কন্টাক্ট-প্রোগ্রামের-বিজ্ঞপ্তি-২০২৪-২০২৬.pdf", "709 KB"],
  ["0005", "Centre for Internal Quality Assurance (CIQA) meetings for the session 2025-2026", "2026-08-27", "Centre for Internal Quality Assurance (CIQA) meetings for the session 2025-2026", "CIQA-2nd-meeting-20251125.pdf", "880 KB"],
  ["0006", "Computer Science Semester-II Exam 2026 Schedule", "2026-09-03", "Computer Science Semester-II Exam 2026 Schedule", "computer-science-2nd-sem-2026-exam-schedule.pdf", "262 KB"],
  ["0007", "MBA Semester-II Exam 2026 Schedule", "2026-09-03", "MBA Semester-II Exam 2026 Schedule", "mba-2nd-sem-2026-exam-schedule.pdf", "328 KB"],
  ["0008", "Last date of Admission extended", "2026-09-29", "Last date for admission has been extended for Postgraduate Programmes (2026-28) and MBA Programme (2026-28).", "admission-extension-2026-27.pdf", "284 KB"],
  ["0009", "Virtual Interaction Round for Admission to MBA Programme (2026-28)", "2026-10-05", "Applicants to the MBA programme are asked to attend the Virtual Interaction Round compulsorily.", "mba-admission-vir-2026.pdf", "389 KB"],
  ["0010", "Notification regarding original documents verification for provisional admission", "2026-10-12", "Notification regarding original documents verification for provisional admission (only for the Bardhaman Centre).", "verification-schedule-2026.pdf", "408 KB"],
  ["0011", "Notification regarding original documents verification for provisionally selected in the Merit list to the MBA programme", "2026-10-13", "Schedule for original documents verification and submission of MBA admission forms.", "schedule-for-original-documents-verification-of-MBA-July-2026-2028.pdf", "554 KB"],
].map(([id, title, publishedOn, description, filename, fileSize], index) => ({ id, title, publishedOn, description, category: "Notice", isNew: index > 7, files: [file(`/uploads/notices/${filename}`, fileSize)] }));

export const programmes: Programme[] = [
  { id: "postgraduate-programmes", name: "Master's Programmes (M.A. / M.Sc.)", level: "Postgraduate Programmes", duration: "2 Years / 4 Semesters", deliveryMode: "Through Study Centres", imageUrl: "/assets/images/programmes/postgraduate-study-centres.png", imageAlt: "Postgraduate learners studying together at a study centre", description: "Pursue postgraduate studies with the flexibility of distance learning through our network of Study Centres.", cardDetails: [{ label: "Subjects", value: "Computer Science (CBCS), Bengali, English, Sanskrit, History & Philosophy" }, { label: "Location", value: "Through Study Centres" }], admissionInstructions: [{ label: "General subjects", fileUrl: "/uploads/programmes/pg-admission-instruction.pdf" }, { label: "Computer Science", fileUrl: "/uploads/programmes/pg-admission-computer-science-instruction.pdf" }] },
  { id: "bachelor-of-education", name: "Bachelor of Education (B.Ed.)", level: "Professional Programme", duration: "2 Years", deliveryMode: "On-campus", imageUrl: "/assets/images/programmes/bed-teacher-education.png", imageAlt: "Teacher educator guiding trainee teachers in a classroom", description: "A professional teacher education programme designed to develop the knowledge, skills and competencies required for a career in education.", cardDetails: [{ label: "Location", value: "The University of Burdwan Campus only" }], admissionInstructions: [] },
  { id: "master-of-business-administration", name: "Master of Business Administration (MBA)", level: "Management Programme", duration: "4 Semesters", deliveryMode: "On-campus", imageUrl: "/assets/images/programmes/mba-management.png", imageAlt: "MBA students collaborating on a business strategy project", description: "Develop managerial, analytical and leadership capabilities through an MBA programme offering specialisations across key areas of business management.", cardDetails: [{ label: "Specialisations", value: "Human Resource, Finance, Marketing, Systems & Operations" }, { label: "Location", value: "The University of Burdwan Campus only" }], admissionInstructions: [{ label: "MBA", fileUrl: "/uploads/programmes/mba-admission-instruction.pdf" }] },
];

export const heiDocuments: HeiDocument[] = [
  { id: "001", title: "CIQA 2024-2025", publishedOn: "2026-04-29", files: [file("/uploads/hei-docs/CIQA-1st-Meeting-12092024-2.pdf", "340 KB"), file("/uploads/hei-docs/CIQA-Resolution-19092024.pdf", "541 KB")] },
  { id: "002", title: "Application to UGC DEB for Recognition of Programme for the session 2025-2026", publishedOn: "2026-04-15", files: [file("/uploads/hei-docs/Application-for-Recognition-2025-2026.pdf", "520 KB")] },
  { id: "003", title: "Political Science Programme project Report (PPR) Session 2025-2026", publishedOn: "2026-04-10", files: [file("/uploads/hei-docs/PPR-Pol.-Sc.-2025-26.pdf", "5.3 MB")] },
  { id: "004", title: "UGC - DEB Affidavit for the Academic Session 2025-2026", publishedOn: "2026-04-10", files: [file("/uploads/hei-docs/Affidavit-2025.pdf", "442 KB")] },
  { id: "005", title: "CIQA 2025-2026", publishedOn: "2026-08-27", files: [file("/uploads/hei-docs/CIQA-2nd-meeting-20251125.pdf", "880 KB"), file("/uploads/hei-docs/CIQA-1st-meeting-20251125.pdf", "945 KB")] },
];

export const noticeMarqueeMessages = ["Virtual Interaction Round for Admission to MBA Programme (2026-28) on October 7, 2026.", "The last date for admission has been extended upto 04.10.2026.", "Applications for the Post Graduate Programme (2026-28) are now open.", "Applications for the MBA Programme (2026-28) are now open."];

export const formatDate = (date: string) => new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${date}T00:00:00`));
