import {
  Student,
  FeeItem,
  PaymentTransaction,
  AdmissionApplication,
  GrievanceRecord,
  Notice,
  EntranceResultRecord,
  GalleryPhoto,
  ContactMessage,
  LeaveRequest
} from '../types';

const env = import.meta.env as Record<string, string | undefined>;
const PAYLOAD_URL = (env.VITE_PAYLOAD_URL || '').replace(/\/+$/, '');

export const isPayloadConfigured = (): boolean => {
  return Boolean(PAYLOAD_URL && !PAYLOAD_URL.includes('your-payload-url'));
};

export const getPayloadBaseUrl = (): string => PAYLOAD_URL;

async function payloadFetch<T>(path: string, options?: RequestInit): Promise<T | null> {
  if (!isPayloadConfigured()) return null;

  try {
    const res = await fetch(`${PAYLOAD_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {}),
      },
      ...options,
    });
    if (!res.ok) {
      throw new Error(`Payload API ${res.status}: ${res.statusText}`);
    }
    return (await res.json()) as T;
  } catch (err) {
    console.warn(`Payload API request failed (${path}):`, err);
    return null;
  }
}

interface PayloadListResponse<T> {
  docs: T[];
  totalDocs: number;
}

export const payloadService = {
  isConfigured: isPayloadConfigured,

  async testConnection(): Promise<{ connected: boolean; message: string }> {
    if (!isPayloadConfigured()) {
      return { connected: false, message: 'VITE_PAYLOAD_URL not configured' };
    }
    const res = await payloadFetch<PayloadListResponse<Record<string, unknown>>>('/api/students?limit=1');
    if (res && Array.isArray(res.docs)) {
      return { connected: true, message: `Connected to Payload CMS (${PAYLOAD_URL})` };
    }
    return { connected: false, message: 'Payload CMS server unreachable' };
  },

  // Students
  async fetchStudents(): Promise<Student[] | null> {
    const res = await payloadFetch<PayloadListResponse<Record<string, unknown>>>('/api/students?limit=200');
    if (!res || !res.docs.length) return null;
    return res.docs.map((doc) => ({
      id: String(doc.id),
      admissionNo: String(doc.admissionNo || ''),
      rollNo: String(doc.rollNo || ''),
      name: String(doc.name || ''),
      gender: (doc.gender === 'Female' ? 'Female' : 'Male'),
      dob: String(doc.dob || ''),
      grade: String(doc.grade || ''),
      section: String(doc.section || ''),
      parentName: String(doc.parentName || ''),
      parentPhone: String(doc.parentPhone || ''),
      parentEmail: String(doc.parentEmail || ''),
      address: String(doc.address || ''),
      photo: String(doc.photo || '/live-assets/logo.webp'),
      bloodGroup: String(doc.bloodGroup || ''),
      emergencyContact: String(doc.emergencyContact || ''),
      attendanceRate: Number(doc.attendanceRate ?? 95),
      feeDue: Number(doc.feeDue ?? 0),
      feePaid: Number(doc.feePaid ?? 0),
      status: doc.status === 'Inactive' ? 'Inactive' : 'Active',
    }));
  },

  async updateStudentFeeBalance(studentId: string, feePaid: number, feeDue: number): Promise<boolean> {
    const res = await payloadFetch(`/api/students/${studentId}`, {
      method: 'PATCH',
      body: JSON.stringify({ feePaid, feeDue }),
    });
    return Boolean(res);
  },

  // Fees
  async fetchFees(): Promise<FeeItem[] | null> {
    const res = await payloadFetch<PayloadListResponse<Record<string, unknown>>>('/api/fees?limit=200');
    if (!res || !res.docs.length) return null;
    return res.docs.map((doc) => ({
      id: String(doc.id),
      studentId: String(doc.studentId || ''),
      admissionNo: String(doc.admissionNo || ''),
      studentName: String(doc.studentName || ''),
      grade: String(doc.grade || ''),
      term: String(doc.term || ''),
      title: String(doc.title || ''),
      amount: Number(doc.amount ?? 0),
      dueDate: String(doc.dueDate || ''),
      status: (doc.status as FeeItem['status']) || 'PENDING',
      paidDate: doc.paidDate ? String(doc.paidDate) : undefined,
      receiptNo: doc.receiptNo ? String(doc.receiptNo) : undefined,
    }));
  },

  async markFeePaid(feeId: string, paidDate: string, receiptNo: string): Promise<boolean> {
    const res = await payloadFetch(`/api/fees/${feeId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'PAID', paidDate, receiptNo }),
    });
    return Boolean(res);
  },

  // Transactions
  async fetchTransactions(): Promise<PaymentTransaction[] | null> {
    const res = await payloadFetch<PayloadListResponse<Record<string, unknown>>>('/api/transactions?limit=200&sort=-createdAt');
    if (!res || !res.docs.length) return null;
    return res.docs.map((doc) => ({
      id: String(doc.id),
      receiptNo: String(doc.receiptNo || ''),
      orderId: String(doc.orderId || ''),
      paymentId: String(doc.paymentId || ''),
      studentId: String(doc.studentId || ''),
      studentName: String(doc.studentName || ''),
      admissionNo: String(doc.admissionNo || ''),
      grade: String(doc.grade || ''),
      amount: Number(doc.amount ?? 0),
      paymentMethod: (doc.paymentMethod as PaymentTransaction['paymentMethod']) || 'UPI',
      date: String(doc.date || ''),
      status: doc.status === 'FAILED' ? 'FAILED' : 'SUCCESS',
      feeTitle: String(doc.feeTitle || ''),
    }));
  },

  async saveTransaction(data: PaymentTransaction): Promise<boolean> {
    const { id: _id, ...payloadBody } = data;
    const res = await payloadFetch('/api/transactions', {
      method: 'POST',
      body: JSON.stringify(payloadBody),
    });
    return Boolean(res);
  },

  // Admissions
  async fetchAdmissions(): Promise<AdmissionApplication[] | null> {
    const res = await payloadFetch<PayloadListResponse<Record<string, unknown>>>('/api/admissions?limit=200&sort=-createdAt');
    if (!res || !res.docs.length) return null;
    return res.docs.map((doc) => ({
      id: String(doc.id),
      applicationId: String(doc.applicationId || ''),
      studentName: String(doc.studentName || ''),
      dob: String(doc.dob || ''),
      gender: String(doc.gender || ''),
      gradeApplying: String(doc.gradeApplying || ''),
      targetCourse: String(doc.targetCourse || ''),
      parentName: String(doc.parentName || ''),
      parentEmail: String(doc.parentEmail || ''),
      parentPhone: String(doc.parentPhone || ''),
      previousSchool: String(doc.previousSchool || ''),
      address: String(doc.address || ''),
      appliedDate: String(doc.appliedDate || ''),
      status: (doc.status as AdmissionApplication['status']) || 'SUBMITTED',
    }));
  },

  async saveAdmission(data: AdmissionApplication): Promise<boolean> {
    const { id: _id, ...payloadBody } = data;
    const res = await payloadFetch('/api/admissions', {
      method: 'POST',
      body: JSON.stringify(payloadBody),
    });
    return Boolean(res);
  },

  // Grievances
  async fetchGrievances(): Promise<GrievanceRecord[] | null> {
    const res = await payloadFetch<PayloadListResponse<Record<string, unknown>>>('/api/grievances?limit=200&sort=-createdAt');
    if (!res || !res.docs.length) return null;
    return res.docs.map((doc) => ({
      id: String(doc.id),
      ticketNo: String(doc.ticketNo || ''),
      fullName: String(doc.fullName || ''),
      mobileNo: String(doc.mobileNo || ''),
      subject: String(doc.subject || ''),
      category: (doc.category as GrievanceRecord['category']) || 'Academic',
      message: String(doc.message || ''),
      submittedAt: String(doc.submittedAt || ''),
      status: (doc.status as GrievanceRecord['status']) || 'SUBMITTED',
      resolutionNotes: doc.resolutionNotes ? String(doc.resolutionNotes) : undefined,
    }));
  },

  async saveGrievance(data: GrievanceRecord): Promise<boolean> {
    const { id: _id, ...payloadBody } = data;
    const res = await payloadFetch('/api/grievances', {
      method: 'POST',
      body: JSON.stringify(payloadBody),
    });
    return Boolean(res);
  },

  // Contact Messages
  async saveContactMessage(data: ContactMessage): Promise<boolean> {
    const { id: _id, ...payloadBody } = data;
    const res = await payloadFetch('/api/contact-messages', {
      method: 'POST',
      body: JSON.stringify(payloadBody),
    });
    return Boolean(res);
  },

  // Leave Requests
  async fetchLeaveRequests(): Promise<LeaveRequest[] | null> {
    const res = await payloadFetch<PayloadListResponse<Record<string, unknown>>>('/api/leave-requests?limit=200&sort=-createdAt');
    if (!res || !res.docs.length) return null;
    return res.docs.map((doc) => ({
      id: String(doc.id),
      studentId: String(doc.studentId || ''),
      studentName: String(doc.studentName || ''),
      admissionNo: String(doc.admissionNo || ''),
      grade: String(doc.grade || ''),
      days: Number(doc.days ?? 1),
      reason: String(doc.reason || ''),
      submittedAt: String(doc.submittedAt || ''),
      status: (doc.status as LeaveRequest['status']) || 'PENDING',
    }));
  },

  async saveLeaveRequest(data: LeaveRequest): Promise<boolean> {
    const { id: _id, ...payloadBody } = data;
    const res = await payloadFetch('/api/leave-requests', {
      method: 'POST',
      body: JSON.stringify(payloadBody),
    });
    return Boolean(res);
  },

  // Notices (CMS-managed)
  async fetchNotices(): Promise<Notice[] | null> {
    const res = await payloadFetch<PayloadListResponse<Record<string, unknown>>>('/api/notices?limit=100&sort=-createdAt&depth=1');
    if (!res || !res.docs.length) return null;
    return res.docs.map((doc) => {
      const attachment = doc.attachment as { url?: string; filename?: string } | null | undefined;
      const uploadedUrl = attachment?.url ? `${PAYLOAD_URL}${attachment.url}` : undefined;
      return {
        id: String(doc.id),
        title: String(doc.title || ''),
        category: (doc.category as Notice['category']) || 'GENERAL',
        date: String(doc.date || ''),
        summary: String(doc.summary || ''),
        content: String(doc.content || ''),
        important: Boolean(doc.important),
        fileUrl: uploadedUrl || (doc.fileUrl ? String(doc.fileUrl) : undefined),
        attachmentName: attachment?.filename || (doc.attachmentName ? String(doc.attachmentName) : undefined),
      };
    });
  },

  // Entrance Results (CMS-managed)
  async fetchResults(): Promise<EntranceResultRecord[] | null> {
    const res = await payloadFetch<PayloadListResponse<Record<string, unknown>>>('/api/results?limit=200&sort=rank');
    if (!res || !res.docs.length) return null;
    return res.docs.map((doc) => ({
      rollNo: String(doc.rollNo || ''),
      studentName: String(doc.studentName || ''),
      fatherName: String(doc.fatherName || ''),
      classLevel: String(doc.classLevel || ''),
      marksObtained: Number(doc.marksObtained ?? 0),
      totalMarks: Number(doc.totalMarks ?? 300),
      percentage: Number(doc.percentage ?? 0),
      rank: Number(doc.rank ?? 0),
      status: (doc.status as EntranceResultRecord['status']) || 'QUALIFIED',
      testDate: String(doc.testDate || ''),
      interviewDate: doc.interviewDate ? String(doc.interviewDate) : undefined,
      admissionDate: doc.admissionDate ? String(doc.admissionDate) : undefined,
      remarks: String(doc.remarks || ''),
    }));
  },

  // Gallery Photos (CMS-managed)
  async fetchGallery(): Promise<GalleryPhoto[] | null> {
    const res = await payloadFetch<PayloadListResponse<Record<string, unknown>>>('/api/gallery?limit=100&sort=-createdAt&depth=1');
    if (!res || !res.docs.length) return null;
    return res.docs.map((doc) => {
      const image = doc.image as { url?: string } | null | undefined;
      const uploadedUrl = image?.url ? `${PAYLOAD_URL}${image.url}` : undefined;
      return {
        id: String(doc.id),
        title: String(doc.title || ''),
        category: (doc.category as GalleryPhoto['category']) || 'Campus',
        imageUrl: uploadedUrl || String(doc.imageUrl || ''),
        caption: String(doc.caption || ''),
        date: doc.date ? String(doc.date) : undefined,
      };
    });
  },
};
