import {
  AdmissionInquiry,
  ClinicalRotation,
  Employee,
  Faculty,
  FinanceRecord,
  INITIAL_EMPLOYEES,
  INITIAL_FACULTY,
  INITIAL_FINANCE,
  INITIAL_INQUIRIES,
  INITIAL_LOGBOOKS,
  INITIAL_NOTICES,
  INITIAL_ROTATIONS,
  INITIAL_STUDENTS,
  LogbookEntry,
  Notice,
  Student,
  UserRole,
} from "../mock-data";

export const STORAGE_KEY = "knpi_erp_mvp_state_v1";

export interface ErpState {
  students: Student[];
  faculty: Faculty[];
  employees: Employee[];
  finance: FinanceRecord[];
  notices: Notice[];
  inquiries: AdmissionInquiry[];
  rotations: ClinicalRotation[];
  logbooks: LogbookEntry[];
}

export const DEFAULT_STATE: ErpState = {
  students: INITIAL_STUDENTS,
  faculty: INITIAL_FACULTY,
  employees: INITIAL_EMPLOYEES,
  finance: INITIAL_FINANCE,
  notices: INITIAL_NOTICES,
  inquiries: INITIAL_INQUIRIES,
  rotations: INITIAL_ROTATIONS,
  logbooks: INITIAL_LOGBOOKS,
};

export interface ErpContextValue extends ErpState {
  role: UserRole;
  setRole: (role: UserRole) => void;
  hydrated: boolean;
  addStudent: (student: Omit<Student, "id">) => void;
  deleteStudent: (id: string) => void;
  addFaculty: (faculty: Omit<Faculty, "id">) => void;
  addEmployee: (employee: Omit<Employee, "id">) => void;
  addFinanceRecord: (record: Omit<FinanceRecord, "id">) => void;
  markFinancePaid: (id: string) => void;
  addNotice: (notice: Omit<Notice, "id" | "date">) => void;
  togglePinNotice: (id: string) => void;
  deleteNotice: (id: string) => void;
  addInquiry: (inquiry: Omit<AdmissionInquiry, "id" | "date" | "status">) => void;
  updateInquiryStatus: (id: string, status: AdmissionInquiry["status"]) => void;
  convertInquiryToStudent: (id: string) => void;
  toggleVerifyLogbook: (id: string) => void;
  resetDemoData: () => void;
}
