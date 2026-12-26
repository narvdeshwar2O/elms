import { ClinicalRotation, LogbookEntry } from "./types";

export const INITIAL_ROTATIONS: ClinicalRotation[] = [
  {
    id: "rot-1",
    batch: "B.Sc. Nursing Year 2 - Batch A",
    department: "Medical-Surgical Nursing",
    unit: "General Ward & OPD",
    supervisor: "Mrs. Sunita Mishra",
    period: "Dec 1 – Dec 31, 2026",
    studentsCount: 30,
    status: "Ongoing",
  },
  {
    id: "rot-2",
    batch: "GNM Year 2 - Batch B",
    department: "OBG & Midwifery",
    unit: "Maternity Ward",
    supervisor: "Mrs. Kavita Singh",
    period: "Dec 1 – Dec 31, 2026",
    studentsCount: 30,
    status: "Ongoing",
  },
  {
    id: "rot-3",
    batch: "B.Sc. Nursing Year 1",
    department: "Community Health Nursing",
    unit: "Primary Health Center, Goraha",
    supervisor: "Mr. Vivek Tiwari",
    period: "Jan 4 – Feb 2, 2027",
    studentsCount: 60,
    status: "Upcoming",
  },
];

export const INITIAL_LOGBOOKS: LogbookEntry[] = [
  {
    id: "log-1",
    studentName: "Anjali Verma",
    competencyCode: "NF-1.4",
    procedure: "Vital signs monitoring, BP recording & patient charting",
    department: "Nursing Foundation",
    level: "Performed",
    date: "2026-12-18",
    verified: true,
  },
  {
    id: "log-2",
    studentName: "Pooja Yadav",
    competencyCode: "OBG-2.3",
    procedure: "Antenatal checkup & maternal health counseling",
    department: "OBG & Midwifery",
    level: "Assisted",
    date: "2026-12-19",
    verified: false,
  },
  {
    id: "log-3",
    studentName: "Rohit Kumar",
    competencyCode: "AN-03.1",
    procedure: "Hand hygiene & sterile dressing protocol demonstration",
    department: "Medical-Surgical Nursing",
    level: "Observed",
    date: "2026-12-16",
    verified: true,
  },
];
