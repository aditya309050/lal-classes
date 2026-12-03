import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  UserRole,
  ActiveView,
  Student,
  Teacher,
  FeeItem,
  PaymentTransaction,
  Notice,
  AdmissionApplication,
  GrievanceRecord,
  EntranceResultRecord,
  ContactMessage,
  LeaveRequest,
  GalleryPhoto
} from '../types';
import {
  INITIAL_STUDENTS,
  INITIAL_TEACHERS,
  INITIAL_FEES,
  INITIAL_TRANSACTIONS,
  INITIAL_NOTICES,
  INITIAL_ADMISSIONS,
  INITIAL_GRIEVANCES,
  ENTRANCE_RESULTS_2026,
  GALLERY_PHOTOS
} from '../data/mockData';
import confetti from 'canvas-confetti';
import { dbService, BackendProvider } from '../services/dbService';

interface LightboxState {
  url: string;
  title: string;
  caption?: string;
}

interface AppContextType {
  // Navigation & Role
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;

  // Student Portal
  activeStudent: Student;
  setActiveStudent: (student: Student) => void;
  allStudents: Student[];
  allTeachers: Teacher[];

  // Fees & Payment
  fees: FeeItem[];
  transactions: PaymentTransaction[];
  initiatePayment: (fee: FeeItem, method?: string) => Promise<PaymentTransaction>;
  selectedFeeForPay: FeeItem | null;
  setSelectedFeeForPay: (fee: FeeItem | null) => void;
  isPaymentModalOpen: boolean;
  setIsPaymentModalOpen: (open: boolean) => void;
  latestReceipt: PaymentTransaction | null;
  setLatestReceipt: (receipt: PaymentTransaction | null) => void;

  // Admissions
  admissions: AdmissionApplication[];
  submitAdmission: (data: Omit<AdmissionApplication, 'id' | 'applicationId' | 'appliedDate' | 'status'>) => AdmissionApplication;
  isAdmissionModalOpen: boolean;
  setIsAdmissionModalOpen: (open: boolean) => void;

  // Results
  entranceResults: EntranceResultRecord[];

  // Grievance / Complain
  grievances: GrievanceRecord[];
  submitGrievance: (data: Omit<GrievanceRecord, 'id' | 'ticketNo' | 'submittedAt' | 'status' | 'resolutionNotes'>) => GrievanceRecord;

  // Contact Messages
  contactMessages: ContactMessage[];
  submitContactMessage: (data: Omit<ContactMessage, 'id' | 'submittedAt' | 'status'>) => ContactMessage;

  // Leave Requests
  leaveRequests: LeaveRequest[];
  submitLeaveRequest: (data: Omit<LeaveRequest, 'id' | 'submittedAt' | 'status'>) => LeaveRequest;

  // Notices & Gallery (CMS-managed)
  notices: Notice[];
  selectedNotice: Notice | null;
  setSelectedNotice: (notice: Notice | null) => void;
  galleryPhotos: GalleryPhoto[];

  // Image Lightbox
  lightbox: LightboxState | null;
  openLightbox: (url: string, title: string, caption?: string) => void;
  closeLightbox: () => void;

  // WhatsApp Inquiry Modal
  isWhatsappModalOpen: boolean;
  setIsWhatsappModalOpen: (open: boolean) => void;

  // Database Connection Status
  isDbConnected: boolean;
  backendProvider: BackendProvider;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>('PUBLIC');
  const [activeView, setActiveView] = useState<ActiveView>('home');

  const [allStudents, setAllStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('lccs_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  // Track active student by ID so feeDue/feePaid always stay live and synced
  const [activeStudentId, setActiveStudentId] = useState<string>(() => allStudents[0]?.id || 'std-1');
  const activeStudent = useMemo(
    () => allStudents.find(s => s.id === activeStudentId) || allStudents[0],
    [allStudents, activeStudentId]
  );
  const setActiveStudent = (student: Student) => {
    setActiveStudentId(student.id);
  };

  const [allTeachers] = useState<Teacher[]>(INITIAL_TEACHERS);

  const [fees, setFees] = useState<FeeItem[]>(() => {
    const saved = localStorage.getItem('lccs_fees');
    return saved ? JSON.parse(saved) : INITIAL_FEES;
  });

  const [transactions, setTransactions] = useState<PaymentTransaction[]>(() => {
    const saved = localStorage.getItem('lccs_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [selectedFeeForPay, setSelectedFeeForPay] = useState<FeeItem | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [latestReceipt, setLatestReceipt] = useState<PaymentTransaction | null>(null);

  const [admissions, setAdmissions] = useState<AdmissionApplication[]>(() => {
    const saved = localStorage.getItem('lccs_admissions');
    return saved ? JSON.parse(saved) : INITIAL_ADMISSIONS;
  });
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);

  const [grievances, setGrievances] = useState<GrievanceRecord[]>(() => {
    const saved = localStorage.getItem('lccs_grievances');
    return saved ? JSON.parse(saved) : INITIAL_GRIEVANCES;
  });

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('lccs_contacts');
    return saved ? JSON.parse(saved) : [];
  });

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(() => {
    const saved = localStorage.getItem('lccs_leaves');
    return saved ? JSON.parse(saved) : [];
  });

  const [notices, setNotices] = useState<Notice[]>(INITIAL_NOTICES);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [entranceResults, setEntranceResults] = useState<EntranceResultRecord[]>(ENTRANCE_RESULTS_2026);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>(GALLERY_PHOTOS);

  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [isWhatsappModalOpen, setIsWhatsappModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDbConnected, setIsDbConnected] = useState<boolean>(false);
  const [backendProvider, setBackendProvider] = useState<BackendProvider>('local');

  // Verify backend (Payload CMS or Supabase) reachability and hydrate remote data on mount
  useEffect(() => {
    if (!dbService.isOnline()) return;

    dbService.testConnection().then(res => {
      setIsDbConnected(res.connected);
      setBackendProvider(res.provider);
      if (!res.connected) return;

      dbService.fetchAdmissions().then(remoteAdmissions => {
        if (remoteAdmissions && remoteAdmissions.length > 0) {
          setAdmissions(remoteAdmissions);
        }
      });
      dbService.fetchGrievances().then(remoteGrievances => {
        if (remoteGrievances && remoteGrievances.length > 0) {
          setGrievances(remoteGrievances);
        }
      });
      dbService.fetchStudents().then(remoteStudents => {
        if (remoteStudents && remoteStudents.length > 0) {
          setAllStudents(remoteStudents);
        }
      });
      dbService.fetchFees().then(remoteFees => {
        if (remoteFees && remoteFees.length > 0) {
          setFees(remoteFees);
        }
      });
      dbService.fetchTransactions().then(remoteTx => {
        if (remoteTx && remoteTx.length > 0) {
          setTransactions(remoteTx);
        }
      });
      dbService.fetchLeaveRequests().then(remoteLeaves => {
        if (remoteLeaves && remoteLeaves.length > 0) {
          setLeaveRequests(remoteLeaves);
        }
      });
      dbService.fetchNotices().then(remoteNotices => {
        if (remoteNotices && remoteNotices.length > 0) {
          setNotices(remoteNotices);
        }
      });
      dbService.fetchResults().then(remoteResults => {
        if (remoteResults && remoteResults.length > 0) {
          setEntranceResults(remoteResults);
        }
      });
      dbService.fetchGallery().then(remoteGallery => {
        if (remoteGallery && remoteGallery.length > 0) {
          setGalleryPhotos(remoteGallery);
        }
      });
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('lccs_students', JSON.stringify(allStudents));
  }, [allStudents]);

  useEffect(() => {
    localStorage.setItem('lccs_fees', JSON.stringify(fees));
  }, [fees]);

  useEffect(() => {
    localStorage.setItem('lccs_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('lccs_admissions', JSON.stringify(admissions));
  }, [admissions]);

  useEffect(() => {
    localStorage.setItem('lccs_grievances', JSON.stringify(grievances));
  }, [grievances]);

  useEffect(() => {
    localStorage.setItem('lccs_contacts', JSON.stringify(contactMessages));
  }, [contactMessages]);

  useEffect(() => {
    localStorage.setItem('lccs_leaves', JSON.stringify(leaveRequests));
  }, [leaveRequests]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const openLightbox = (url: string, title: string, caption?: string) => {
    setLightbox({ url, title, caption });
  };

  const closeLightbox = () => {
    setLightbox(null);
  };

  const initiatePayment = async (fee: FeeItem, method: string = 'UPI'): Promise<PaymentTransaction> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orderId = `ORD_LCCS_${Math.floor(100000 + Math.random() * 900000)}`;
        const paymentId = `pay_lccs_${Math.random().toString(36).substring(2, 10)}`;
        const receiptNo = `LCCS-RCP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const paidDate = new Date().toISOString().split('T')[0];

        const newTx: PaymentTransaction = {
          id: `tx-${Date.now()}`,
          receiptNo,
          orderId,
          paymentId,
          studentId: fee.studentId,
          studentName: fee.studentName,
          admissionNo: fee.admissionNo,
          grade: fee.grade,
          amount: fee.amount,
          paymentMethod: method as PaymentTransaction['paymentMethod'],
          date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
          status: 'SUCCESS',
          feeTitle: fee.title
        };

        setFees(prev => prev.map(f => f.id === fee.id ? {
          ...f,
          status: 'PAID',
          paidDate,
          receiptNo
        } : f));

        const targetStudent = allStudents.find(s => s.id === fee.studentId);
        const updatedPaid = (targetStudent?.feePaid ?? 0) + fee.amount;
        const updatedDue = Math.max(0, (targetStudent?.feeDue ?? fee.amount) - fee.amount);

        setAllStudents(prev => prev.map(s => {
          if (s.id === fee.studentId) {
            return {
              ...s,
              feePaid: s.feePaid + fee.amount,
              feeDue: Math.max(0, s.feeDue - fee.amount)
            };
          }
          return s;
        }));

        setTransactions(prev => [newTx, ...prev]);
        setLatestReceipt(newTx);

        // Sync transaction, fee status, and student balance to cloud DB
        dbService.saveTransaction(newTx);
        dbService.markFeePaid(fee.id, paidDate, receiptNo);
        dbService.updateStudentFeeBalance(fee.studentId, updatedPaid, updatedDue);

        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {
          console.error(e);
        }

        showToast(`Fee Payment of ₹${fee.amount.toLocaleString('en-IN')} Received Successfully!`);
        resolve(newTx);
      }, 1200);
    });
  };

  const submitAdmission = (data: Omit<AdmissionApplication, 'id' | 'applicationId' | 'appliedDate' | 'status'>) => {
    const applicationId = `LCCS-ADM-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newApp: AdmissionApplication = {
      ...data,
      id: `app-${Date.now()}`,
      applicationId,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'SUBMITTED'
    };

    setAdmissions(prev => [newApp, ...prev]);
    dbService.saveAdmission(newApp);

    showToast(`Application ${applicationId} Submitted Successfully!`);

    try {
      confetti({ particleCount: 70, spread: 60 });
    } catch {}

    return newApp;
  };

  const submitGrievance = (data: Omit<GrievanceRecord, 'id' | 'ticketNo' | 'submittedAt' | 'status' | 'resolutionNotes'>) => {
    const ticketNo = `LCCS-GRV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newGrv: GrievanceRecord = {
      ...data,
      id: `grv-${Date.now()}`,
      ticketNo,
      submittedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'SUBMITTED'
    };

    setGrievances(prev => [newGrv, ...prev]);
    dbService.saveGrievance(newGrv);

    showToast(`Complain registered. Your Tracking Ticket ID is ${ticketNo}`);
    return newGrv;
  };

  const submitContactMessage = (data: Omit<ContactMessage, 'id' | 'submittedAt' | 'status'>) => {
    const newMsg: ContactMessage = {
      ...data,
      id: `msg-${Date.now()}`,
      submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      status: 'NEW'
    };

    setContactMessages(prev => [newMsg, ...prev]);
    dbService.saveContactMessage(newMsg);

    showToast('Your message has been saved & sent to Lal Classes Administration!');
    return newMsg;
  };

  const submitLeaveRequest = (data: Omit<LeaveRequest, 'id' | 'submittedAt' | 'status'>) => {
    const newLeave: LeaveRequest = {
      ...data,
      id: `lv-${Date.now()}`,
      submittedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'PENDING'
    };

    setLeaveRequests(prev => [newLeave, ...prev]);
    dbService.saveLeaveRequest(newLeave);

    showToast('Leave request submitted & recorded for Class Teacher review.');
    return newLeave;
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        activeView,
        setActiveView,
        activeStudent,
        setActiveStudent,
        allStudents,
        allTeachers,
        fees,
        transactions,
        initiatePayment,
        selectedFeeForPay,
        setSelectedFeeForPay,
        isPaymentModalOpen,
        setIsPaymentModalOpen,
        latestReceipt,
        setLatestReceipt,
        admissions,
        submitAdmission,
        isAdmissionModalOpen,
        setIsAdmissionModalOpen,
        entranceResults,
        grievances,
        submitGrievance,
        contactMessages,
        submitContactMessage,
        leaveRequests,
        submitLeaveRequest,
        notices,
        selectedNotice,
        setSelectedNotice,
        galleryPhotos,
        lightbox,
        openLightbox,
        closeLightbox,
        isWhatsappModalOpen,
        setIsWhatsappModalOpen,
        isDbConnected,
        backendProvider,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
