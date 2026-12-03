import { supabase, isSupabaseConfigured, testDbConnection } from '../lib/supabase';
import { payloadService, isPayloadConfigured } from './payloadService';
import {
  Student,
  FeeItem,
  PaymentTransaction,
  AdmissionApplication,
  GrievanceRecord,
  ContactMessage,
  LeaveRequest,
  Notice,
  EntranceResultRecord,
  GalleryPhoto
} from '../types';

export type BackendProvider = 'payload' | 'supabase' | 'local';

export const dbService = {
  getProvider(): BackendProvider {
    if (isPayloadConfigured()) return 'payload';
    if (isSupabaseConfigured()) return 'supabase';
    return 'local';
  },

  isOnline(): boolean {
    return isPayloadConfigured() || isSupabaseConfigured();
  },

  async testConnection(): Promise<{ connected: boolean; provider: BackendProvider; message: string }> {
    if (isPayloadConfigured()) {
      const res = await payloadService.testConnection();
      if (res.connected) {
        return { connected: true, provider: 'payload', message: res.message };
      }
    }
    if (isSupabaseConfigured()) {
      const res = await testDbConnection();
      if (res.connected) {
        return { connected: true, provider: 'supabase', message: res.message };
      }
    }
    return {
      connected: false,
      provider: 'local',
      message: 'Running in Local Storage Mode',
    };
  },

  // Admissions
  async saveAdmission(data: AdmissionApplication): Promise<{ success: boolean; error?: string }> {
    if (isPayloadConfigured()) {
      const ok = await payloadService.saveAdmission(data);
      if (ok) return { success: true };
    }
    if (!isSupabaseConfigured()) return { success: true };

    try {
      const { error } = await supabase.from('admissions').insert([
        {
          id: data.id,
          application_id: data.applicationId,
          student_name: data.studentName,
          dob: data.dob,
          gender: data.gender,
          grade_applying: data.gradeApplying,
          target_course: data.targetCourse,
          parent_name: data.parentName,
          parent_email: data.parentEmail,
          parent_phone: data.parentPhone,
          previous_school: data.previousSchool,
          address: data.address,
          applied_date: data.appliedDate,
          status: data.status,
        },
      ]);
      if (error) throw error;
      return { success: true };
    } catch (err: unknown) {
      console.warn('Database save failed, fallback to local storage:', err);
      return { success: false, error: err instanceof Error ? err.message : 'Database error' };
    }
  },

  async fetchAdmissions(): Promise<AdmissionApplication[] | null> {
    if (isPayloadConfigured()) {
      const remote = await payloadService.fetchAdmissions();
      if (remote) return remote;
    }
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error } = await supabase
        .from('admissions')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (!data) return null;

      return data.map(row => ({
        id: row.id,
        applicationId: row.application_id,
        studentName: row.student_name,
        dob: row.dob,
        gender: row.gender,
        gradeApplying: row.grade_applying,
        targetCourse: row.target_course,
        parentName: row.parent_name,
        parentEmail: row.parent_email,
        parentPhone: row.parent_phone,
        previousSchool: row.previous_school,
        address: row.address,
        appliedDate: row.applied_date,
        status: row.status,
      }));
    } catch (err) {
      console.warn('Failed to fetch admissions from database:', err);
      return null;
    }
  },

  // Grievances
  async saveGrievance(data: GrievanceRecord): Promise<{ success: boolean; error?: string }> {
    if (isPayloadConfigured()) {
      const ok = await payloadService.saveGrievance(data);
      if (ok) return { success: true };
    }
    if (!isSupabaseConfigured()) return { success: true };

    try {
      const { error } = await supabase.from('grievances').insert([
        {
          id: data.id,
          ticket_no: data.ticketNo,
          full_name: data.fullName,
          mobile_no: data.mobileNo,
          subject: data.subject,
          category: data.category,
          message: data.message,
          submitted_at: data.submittedAt,
          status: data.status,
          resolution_notes: data.resolutionNotes || null,
        },
      ]);
      if (error) throw error;
      return { success: true };
    } catch (err: unknown) {
      console.warn('Grievance db save error:', err);
      return { success: false, error: err instanceof Error ? err.message : 'Database error' };
    }
  },

  async fetchGrievances(): Promise<GrievanceRecord[] | null> {
    if (isPayloadConfigured()) {
      const remote = await payloadService.fetchGrievances();
      if (remote) return remote;
    }
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error } = await supabase
        .from('grievances')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (!data) return null;

      return data.map(row => ({
        id: row.id,
        ticketNo: row.ticket_no,
        fullName: row.full_name,
        mobileNo: row.mobile_no,
        subject: row.subject,
        category: row.category,
        message: row.message,
        submittedAt: row.submitted_at,
        status: row.status,
        resolutionNotes: row.resolution_notes || undefined,
      }));
    } catch (err) {
      console.warn('Failed to fetch grievances from database:', err);
      return null;
    }
  },

  // Transactions
  async saveTransaction(data: PaymentTransaction): Promise<{ success: boolean; error?: string }> {
    if (isPayloadConfigured()) {
      const ok = await payloadService.saveTransaction(data);
      if (ok) return { success: true };
    }
    if (!isSupabaseConfigured()) return { success: true };

    try {
      const { error } = await supabase.from('transactions').insert([
        {
          id: data.id,
          receipt_no: data.receiptNo,
          order_id: data.orderId,
          payment_id: data.paymentId,
          student_id: data.studentId,
          student_name: data.studentName,
          admission_no: data.admissionNo,
          grade: data.grade,
          amount: data.amount,
          payment_method: data.paymentMethod,
          date: data.date,
          status: data.status,
          fee_title: data.feeTitle,
        },
      ]);
      if (error) throw error;
      return { success: true };
    } catch (err: unknown) {
      console.warn('Transaction db save error:', err);
      return { success: false, error: err instanceof Error ? err.message : 'Database error' };
    }
  },

  async fetchTransactions(): Promise<PaymentTransaction[] | null> {
    if (isPayloadConfigured()) {
      const remote = await payloadService.fetchTransactions();
      if (remote) return remote;
    }
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (!data || data.length === 0) return null;

      return data.map(row => ({
        id: row.id,
        receiptNo: row.receipt_no,
        orderId: row.order_id,
        paymentId: row.payment_id,
        studentId: row.student_id,
        studentName: row.student_name,
        admissionNo: row.admission_no,
        grade: row.grade,
        amount: Number(row.amount),
        paymentMethod: row.payment_method,
        date: row.date,
        status: row.status,
        feeTitle: row.fee_title,
      }));
    } catch (err) {
      console.warn('Failed to fetch transactions from db:', err);
      return null;
    }
  },

  async markFeePaid(feeId: string, paidDate: string, receiptNo: string): Promise<{ success: boolean; error?: string }> {
    if (isPayloadConfigured()) {
      const ok = await payloadService.markFeePaid(feeId, paidDate, receiptNo);
      if (ok) return { success: true };
    }
    if (!isSupabaseConfigured()) return { success: true };

    try {
      const { error } = await supabase
        .from('fees')
        .update({ status: 'PAID', paid_date: paidDate, receipt_no: receiptNo })
        .eq('id', feeId);
      if (error) throw error;
      return { success: true };
    } catch (err: unknown) {
      console.warn('Fee update db error:', err);
      return { success: false, error: err instanceof Error ? err.message : 'Database error' };
    }
  },

  async updateStudentFeeBalance(studentId: string, feePaid: number, feeDue: number): Promise<{ success: boolean; error?: string }> {
    if (isPayloadConfigured()) {
      const ok = await payloadService.updateStudentFeeBalance(studentId, feePaid, feeDue);
      if (ok) return { success: true };
    }
    if (!isSupabaseConfigured()) return { success: true };

    try {
      const { error } = await supabase
        .from('students')
        .update({ fee_paid: feePaid, fee_due: feeDue })
        .eq('id', studentId);
      if (error) throw error;
      return { success: true };
    } catch (err: unknown) {
      console.warn('Student fee balance db update error:', err);
      return { success: false, error: err instanceof Error ? err.message : 'Database error' };
    }
  },

  // Contact Messages
  async saveContactMessage(data: ContactMessage): Promise<{ success: boolean; error?: string }> {
    if (isPayloadConfigured()) {
      const ok = await payloadService.saveContactMessage(data);
      if (ok) return { success: true };
    }
    if (!isSupabaseConfigured()) return { success: true };

    try {
      const { error } = await supabase.from('contact_messages').insert([
        {
          id: data.id,
          full_name: data.fullName,
          email: data.email || null,
          phone: data.phone,
          subject: data.subject,
          message: data.message,
          submitted_at: data.submittedAt,
          status: data.status,
        },
      ]);
      if (error) throw error;
      return { success: true };
    } catch (err: unknown) {
      console.warn('Contact message db save error:', err);
      return { success: false, error: err instanceof Error ? err.message : 'Database error' };
    }
  },

  // Leave Requests
  async saveLeaveRequest(data: LeaveRequest): Promise<{ success: boolean; error?: string }> {
    if (isPayloadConfigured()) {
      const ok = await payloadService.saveLeaveRequest(data);
      if (ok) return { success: true };
    }
    if (!isSupabaseConfigured()) return { success: true };

    try {
      const { error } = await supabase.from('leave_requests').insert([
        {
          id: data.id,
          student_id: data.studentId,
          student_name: data.studentName,
          admission_no: data.admissionNo,
          grade: data.grade,
          days: data.days,
          reason: data.reason,
          submitted_at: data.submittedAt,
          status: data.status,
        },
      ]);
      if (error) throw error;
      return { success: true };
    } catch (err: unknown) {
      console.warn('Leave request db save error:', err);
      return { success: false, error: err instanceof Error ? err.message : 'Database error' };
    }
  },

  async fetchLeaveRequests(): Promise<LeaveRequest[] | null> {
    if (isPayloadConfigured()) {
      const remote = await payloadService.fetchLeaveRequests();
      if (remote) return remote;
    }
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error } = await supabase
        .from('leave_requests')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (!data) return null;

      return data.map(row => ({
        id: row.id,
        studentId: row.student_id,
        studentName: row.student_name,
        admissionNo: row.admission_no,
        grade: row.grade,
        days: Number(row.days),
        reason: row.reason,
        submittedAt: row.submitted_at,
        status: row.status,
      }));
    } catch (err) {
      console.warn('Failed to fetch leave requests from db:', err);
      return null;
    }
  },

  // Students
  async fetchStudents(): Promise<Student[] | null> {
    if (isPayloadConfigured()) {
      const remote = await payloadService.fetchStudents();
      if (remote) return remote;
    }
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error } = await supabase.from('students').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return null;

      return data.map(row => ({
        id: row.id,
        admissionNo: row.admission_no,
        rollNo: row.roll_no,
        name: row.name,
        gender: row.gender,
        dob: row.dob,
        grade: row.grade,
        section: row.section,
        parentName: row.parent_name,
        parentPhone: row.parent_phone,
        parentEmail: row.parent_email,
        address: row.address,
        photo: row.photo,
        bloodGroup: row.blood_group,
        emergencyContact: row.emergency_contact,
        attendanceRate: Number(row.attendance_rate),
        feeDue: Number(row.fee_due),
        feePaid: Number(row.fee_paid),
        status: row.status,
      }));
    } catch (err) {
      console.warn('Failed to fetch students from db:', err);
      return null;
    }
  },

  // Fees
  async fetchFees(): Promise<FeeItem[] | null> {
    if (isPayloadConfigured()) {
      const remote = await payloadService.fetchFees();
      if (remote) return remote;
    }
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error } = await supabase.from('fees').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return null;

      return data.map(row => ({
        id: row.id,
        studentId: row.student_id,
        admissionNo: row.admission_no,
        studentName: row.student_name,
        grade: row.grade,
        term: row.term,
        title: row.title,
        amount: Number(row.amount),
        dueDate: row.due_date,
        status: row.status,
        paidDate: row.paid_date || undefined,
        receiptNo: row.receipt_no || undefined,
      }));
    } catch (err) {
      console.warn('Failed to fetch fees from db:', err);
      return null;
    }
  },

  // CMS Content Collections (Payload CMS)
  async fetchNotices(): Promise<Notice[] | null> {
    if (isPayloadConfigured()) {
      return payloadService.fetchNotices();
    }
    return null;
  },

  async fetchResults(): Promise<EntranceResultRecord[] | null> {
    if (isPayloadConfigured()) {
      return payloadService.fetchResults();
    }
    return null;
  },

  async fetchGallery(): Promise<GalleryPhoto[] | null> {
    if (isPayloadConfigured()) {
      return payloadService.fetchGallery();
    }
    return null;
  },
};
