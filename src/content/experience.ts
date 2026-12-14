export interface TimelineEntry {
  period: string;
  title: string;
  place: string;
  location?: string;
  points: string[];
}

export const experience: TimelineEntry[] = [
  {
    period: "Aug – Oct 2025",
    title: "Technology Audit Intern",
    place: "Bank Alfalah",
    location: "Karachi",
    points: [
      "Reviewed IT systems and controls, and took part in access reviews",
      "Helped prepare audit reports",
      "Gained exposure to cybersecurity risk and IT governance",
    ],
  },
  {
    period: "Aug – Nov 2024",
    title: "Web Development Intern",
    place: "Code Alpha",
    location: "Remote",
    points: [
      "Built an Age Calculator web app",
      "Practised component structuring, cross-browser testing and responsive UI",
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    period: "2022 – 2026",
    title: "BS Software Engineering",
    place: "SSUET",
    location: "Karachi",
    points: [],
  },
  {
    period: "2020 – 2022",
    title: "Pre-Engineering, Grade A",
    place: "Govt Degree College, SRE Majeed",
    location: "Karachi",
    points: [],
  },
];
