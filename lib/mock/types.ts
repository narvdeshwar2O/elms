export type UserRole = "Admin" | "Dean" | "Faculty" | "Finance" | "Student";

export interface Student {
  id: string;
  rollNo: string;
  name: string;
  program: "B.Sc. Nursing" | "GNM";
  batch: string;
  phase: string;
  quota: "Merit" | "State" | "Management";
  attendance: number;
  clinicalAttendance: number;
  feeStatus: "Paid" | "Partial" | "Pending";
  email: string;
  phone: string;
  hostel: string;
}

export interface Faculty {
  id: string;
  empId: string;
  name: string;
  designation: "Principal & Professor" | "Professor & HOD" | "Associate Professor" | "Assistant Professor" | "Nursing Tutor";
  department: string;
  qualification: string;
  regNo: string;
  teachingHours: number;
  publications: number;
  status: "Active" | "On Leave" | "Clinical Duty";
  email: string;
}

export interface Employee {
  id: string;
  empId: string;
  name: string;
  role: string;
  department: string;
  shift: "Morning" | "Evening" | "Night" | "General";
  employmentType: "Permanent" | "Contract";
  salary: number;
  status: "Present" | "On Leave" | "Absent";
  phone: string;
}

export interface FinanceRecord {
  id: string;
  receiptNo: string;
  studentName: string;
  rollNo: string;
  feeHead: "Tuition Fee" | "Hostel & Mess" | "Exam Fee" | "Clinical Lab Fee" | "Uniform & Books";
  amount: number;
  paidAmount: number;
  dueDate: string;
  mode: "Online" | "Bank Transfer" | "Cash" | "Cheque" | "Pending";
  status: "Paid" | "Partial" | "Overdue";
}

export interface Notice {
  id: string;
  title: string;
  body: string;
  category: "Academic" | "Exam" | "Clinical" | "Finance" | "HR" | "Urgent";
  audience: "Public" | "All ERP" | "Students" | "Faculty" | "Staff";
  date: string;
  author: string;
  pinned: boolean;
  isPublic: boolean;
  attachmentUrl?: string;
}

export interface AdmissionInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  program: string;
  neetScore: string;
  date: string;
  status: "New" | "Contacted" | "Shortlisted" | "Enrolled";
}

export interface ClinicalRotation {
  id: string;
  batch: string;
  department: string;
  unit: string;
  supervisor: string;
  period: string;
  studentsCount: number;
  status: "Ongoing" | "Upcoming" | "Completed";
}

export interface LogbookEntry {
  id: string;
  studentName: string;
  competencyCode: string;
  procedure: string;
  department: string;
  level: "Observed" | "Assisted" | "Performed";
  date: string;
  verified: boolean;
}

export const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
