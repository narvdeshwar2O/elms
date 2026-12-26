import { Dispatch, SetStateAction } from "react";
import { AdmissionInquiry, Employee, Faculty, FinanceRecord, Notice, Student } from "../mock-data";
import { DEFAULT_STATE, ErpState, STORAGE_KEY } from "./types";

const makeId = (prefix: string) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
const today = () => new Date().toISOString().slice(0, 10);

export function createErpActions(setState: Dispatch<SetStateAction<ErpState>>) {
  return {
    addStudent: (student: Omit<Student, "id">) =>
      setState((p) => ({ ...p, students: [{ ...student, id: makeId("stu") }, ...p.students] })),
    deleteStudent: (id: string) =>
      setState((p) => ({ ...p, students: p.students.filter((s) => s.id !== id) })),
    addFaculty: (member: Omit<Faculty, "id">) =>
      setState((p) => ({ ...p, faculty: [{ ...member, id: makeId("fac") }, ...p.faculty] })),
    addEmployee: (emp: Omit<Employee, "id">) =>
      setState((p) => ({ ...p, employees: [{ ...emp, id: makeId("emp") }, ...p.employees] })),
    addFinanceRecord: (rec: Omit<FinanceRecord, "id">) =>
      setState((p) => ({ ...p, finance: [{ ...rec, id: makeId("fin") }, ...p.finance] })),
    markFinancePaid: (id: string) =>
      setState((p) => ({
        ...p,
        finance: p.finance.map((i) =>
          i.id === id ? { ...i, paidAmount: i.amount, status: "Paid", mode: i.mode === "Pending" ? "Online" : i.mode } : i
        ),
      })),
    addNotice: (notice: Omit<Notice, "id" | "date">) =>
      setState((p) => ({ ...p, notices: [{ ...notice, id: makeId("not"), date: today() }, ...p.notices] })),
    togglePinNotice: (id: string) =>
      setState((p) => ({ ...p, notices: p.notices.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)) })),
    deleteNotice: (id: string) =>
      setState((p) => ({ ...p, notices: p.notices.filter((n) => n.id !== id) })),
    addInquiry: (inq: Omit<AdmissionInquiry, "id" | "date" | "status">) =>
      setState((p) => ({ ...p, inquiries: [{ ...inq, id: makeId("inq"), date: today(), status: "New" }, ...p.inquiries] })),
    updateInquiryStatus: (id: string, status: AdmissionInquiry["status"]) =>
      setState((p) => ({ ...p, inquiries: p.inquiries.map((q) => (q.id === id ? { ...q, status } : q)) })),
    convertInquiryToStudent: (id: string) =>
      setState((p) => {
        const q = p.inquiries.find((x) => x.id === id);
        if (!q || q.status === "Enrolled") return p;
        const prog: Student["program"] = q.program.includes("GNM") ? "GNM" : "B.Sc. Nursing";
        const newStu: Student = {
          id: makeId("stu"),
          rollNo: `KNPI-${prog === "GNM" ? "GNM" : "BSN"}-26-${Math.floor(100 + Math.random() * 899)}`,
          name: q.name,
          program: prog,
          batch: prog === "GNM" ? "2026-2029" : "2026-2030",
          phase: "Year 1",
          quota: "Merit",
          attendance: 100,
          clinicalAttendance: 100,
          feeStatus: "Pending",
          email: q.email,
          phone: q.phone,
          hostel: "Day Scholar",
        };
        return {
          ...p,
          students: [newStu, ...p.students],
          inquiries: p.inquiries.map((x) => (x.id === id ? { ...x, status: "Enrolled" } : x)),
        };
      }),
    toggleVerifyLogbook: (id: string) =>
      setState((p) => ({ ...p, logbooks: p.logbooks.map((e) => (e.id === id ? { ...e, verified: !e.verified } : e)) })),
    resetDemoData: () => {
      setState(DEFAULT_STATE);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
    },
  };
}
