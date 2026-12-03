import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  User, 
  Calendar, 
  Clock, 
  BookOpen, 
  FileText, 
  CreditCard, 
  Award, 
  CheckCircle2, 
  Printer, 
  Sparkles, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Download,
  AlertCircle,
  Lock,
  LogOut,
  ArrowRight
} from 'lucide-react';
import { FeeItem, PaymentTransaction } from '../../types';
import { SCHOOL_INFO } from '../../data/mockData';

interface StudentPortalProps {
  isHome?: boolean;
}

export const StudentPortal: React.FC<StudentPortalProps> = ({ isHome: propIsHome }) => {
  const {
    activeView,
    activeStudent,
    setActiveStudent,
    allStudents,
    fees,
    transactions,
    setSelectedFeeForPay,
    setIsPaymentModalOpen,
    setLatestReceipt,
    entranceResults,
    leaveRequests,
    submitLeaveRequest,
    showToast
  } = useApp();
  const isHome = propIsHome !== undefined ? propIsHome : activeView === 'home';

  const [activeTab, setActiveTab] = useState<'overview' | 'fees' | 'result' | 'leave'>('overview');
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveDays, setLeaveDays] = useState('1');
  const [leaveSubmitted, setLeaveSubmitted] = useState(false);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginAdmNo, setLoginAdmNo] = useState('');
  const [loginDob, setLoginDob] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const query = loginAdmNo.trim().toLowerCase();
    const secret = loginDob.trim();

    if (!query) {
      setLoginError('Please enter your Admission Number or Roll No.');
      return;
    }
    if (!secret) {
      setLoginError('Please enter Date of Birth (YYYY-MM-DD or DD/MM/YYYY) or Registered Mobile Number.');
      return;
    }

    const matched = allStudents.find(
      s => s.admissionNo.toLowerCase() === query || s.rollNo.toLowerCase() === query
    );

    if (!matched) {
      setLoginError('Admission / Roll Number not found. Check format (e.g. LCCS/2026/0158) or use Quick Demo Access below.');
      return;
    }

    // Normalize DOB (support YYYY-MM-DD, DD/MM/YYYY, DD-MM-YYYY) and 10-digit parent mobile
    const [yyyy, mm, dd] = matched.dob.split('-');
    const acceptedDobs = [
      matched.dob,
      `${dd}/${mm}/${yyyy}`,
      `${dd}-${mm}-${yyyy}`
    ];
    const cleanInputDigits = secret.replace(/\D/g, '');
    const cleanPhoneDigits = matched.parentPhone.replace(/\D/g, '');
    const phoneMatches =
      cleanInputDigits.length >= 10 &&
      cleanPhoneDigits.endsWith(cleanInputDigits.slice(-10));

    if (acceptedDobs.includes(secret) || phoneMatches) {
      setActiveStudent(matched);
      setIsAuthenticated(true);
      showToast(`Welcome back, ${matched.name}!`);
    } else {
      setLoginError('Date of Birth or Registered Mobile Number does not match this Admission Number.');
    }
  };

  const handleDemoLogin = (student: typeof activeStudent) => {
    setActiveStudent(student);
    setIsAuthenticated(true);
    showToast(`Logged in as demo scholar: ${student.name}`);
  };

  const studentFees = fees.filter(f => f.studentId === activeStudent.id);
  const studentTx = transactions.filter(t => t.studentId === activeStudent.id);
  const studentLeaves = leaveRequests.filter(l => l.studentId === activeStudent.id);
  const studentResult = entranceResults.find(r => r.studentName.toLowerCase().includes(activeStudent.name.toLowerCase()));

  // Class-wise grouped students for Demo Access & Scholar Switcher
  const [selectedStudentClass, setSelectedStudentClass] = useState<string>('ALL');
  const studentClasses = Array.from(new Set(allStudents.map(s => s.grade))).sort();
  const filteredDemoStudents = selectedStudentClass === 'ALL'
    ? allStudents
    : allStudents.filter(s => s.grade === selectedStudentClass);

  const handlePay = (fee: FeeItem) => {
    setSelectedFeeForPay(fee);
    setIsPaymentModalOpen(true);
  };

  const handleViewReceipt = (fee: FeeItem) => {
    const existingTx = studentTx.find(
      t => (fee.receiptNo && t.receiptNo === fee.receiptNo) || t.feeTitle === fee.title
    );
    if (existingTx) {
      setLatestReceipt(existingTx);
      return;
    }
    const fallbackTx: PaymentTransaction = {
      id: `tx-portal-${fee.id}`,
      receiptNo: fee.receiptNo || `LCCS-RCP-${fee.id.toUpperCase()}`,
      orderId: `ORD_${fee.id.toUpperCase()}`,
      paymentId: 'VERIFIED_COUNTER',
      studentId: fee.studentId,
      studentName: fee.studentName,
      admissionNo: fee.admissionNo,
      grade: fee.grade,
      amount: fee.amount,
      paymentMethod: 'UPI',
      date: fee.paidDate || 'Verified',
      status: 'SUCCESS',
      feeTitle: fee.title
    };
    setLatestReceipt(fallbackTx);
  };

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveReason.trim()) return;
    submitLeaveRequest({
      studentId: activeStudent.id,
      studentName: activeStudent.name,
      admissionNo: activeStudent.admissionNo,
      grade: activeStudent.grade,
      days: Number(leaveDays) || 1,
      reason: leaveReason.trim()
    });
    setLeaveSubmitted(true);
    setLeaveReason('');
    setLeaveDays('1');
    setTimeout(() => {
      setLeaveSubmitted(false);
    }, 3000);
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-slate-50 py-12 lg:py-16 min-h-[85vh] flex items-center justify-center">
        <div className="w-[94%] max-w-md mx-auto">
          <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-xl space-y-6">
            
            {/* Logo & Header */}
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center mx-auto shadow-xs">
                <Lock className="w-8 h-8 text-red-700" />
              </div>
              <h1 className="text-2xl font-black text-slate-900 font-['Outfit']">
                Student & Parent Portal
              </h1>
              <p className="text-xs text-slate-500">
                Official academic records, fee invoices, entrance scorecards & leave management.
              </p>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{loginError}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Admission Number / Roll No.
                </label>
                <input
                  type="text"
                  value={loginAdmNo}
                  onChange={(e) => {
                    setLoginAdmNo(e.target.value);
                    setLoginError('');
                  }}
                  placeholder="e.g. LCCS/2026/0158"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-red-700 bg-slate-50 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Date of Birth / Registered Mobile
                </label>
                <input
                  type="text"
                  value={loginDob}
                  onChange={(e) => setLoginDob(e.target.value)}
                  placeholder="DD/MM/YYYY or Mobile Number"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-red-700 bg-slate-50"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-700 to-red-800 hover:from-red-800 hover:to-red-900 text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Sign In to Scholar Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Access (Class-Wise) */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block text-center">
                Quick Demo Access (Class-Wise Scholars):
              </span>
              <div className="flex flex-wrap justify-center gap-1.5">
                {['ALL', ...studentClasses].map(cls => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setSelectedStudentClass(cls)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                      selectedStudentClass === cls
                        ? 'bg-red-700 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cls === 'ALL' ? 'All Classes' : cls}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                {filteredDemoStudents.map(student => (
                  <button
                    key={student.id}
                    onClick={() => handleDemoLogin(student)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 hover:bg-red-50 hover:border-red-300 border border-slate-200 text-left flex items-center justify-between text-xs transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5">
                      <img src={student.photo} alt={student.name} className="w-7 h-7 rounded-full object-cover border border-slate-300" />
                      <div>
                        <b className="text-slate-800 group-hover:text-red-800 block">{student.name}</b>
                        <span className="text-[10px] text-slate-500">{student.admissionNo} • {student.grade}</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-red-700 group-hover:translate-x-0.5 transition-transform">Demo →</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Help Note */}
            <div className="text-center text-[11px] text-slate-400">
              Need assistance? Call Administration: <a href="tel:+919304222662" className="text-red-700 font-bold hover:underline">+91-9304222662</a>
            </div>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 py-10 lg:py-14 min-h-[85vh]">
      <div className="w-[94%] lg:w-[85%] mx-auto px-2 sm:px-4 lg:px-6 space-y-8">
        
        {/* Scholar Header Bar */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-5">
            <img
              src={activeStudent.photo}
              alt={activeStudent.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-red-700 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded uppercase">
                  Scholar Portal
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded uppercase">
                  {activeStudent.status}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] mt-1">
                {activeStudent.name}
              </h1>
              <p className="text-xs text-slate-500 font-medium">
                Admission No: <b className="text-red-800">{activeStudent.admissionNo}</b> • Roll No: <b>{activeStudent.rollNo}</b> • {activeStudent.grade} ({activeStudent.section})
              </p>
            </div>
          </div>

          {/* Student Switcher & Logout */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="text-right">
              <span className="text-[11px] text-slate-400 block font-semibold">Switch Scholar:</span>
              <select
                value={activeStudent.id}
                onChange={(e) => {
                  const found = allStudents.find(s => s.id === e.target.value);
                  if (found) setActiveStudent(found);
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50 text-slate-800 focus:outline-none"
              >
                {studentClasses.map(cls => (
                  <optgroup key={cls} label={cls}>
                    {allStudents
                      .filter(s => s.grade === cls)
                      .map(s => (
                        <option key={s.id} value={s.id}>{s.name} ({s.rollNo})</option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <button
              onClick={() => {
                setIsAuthenticated(false);
                showToast('Signed out from Scholar Portal.');
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-700 border border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Portal Tabs */}
        <div className="flex border-b border-slate-200 overflow-x-auto gap-2">
          {[
            { id: 'overview', label: 'Dashboard & Attendance' },
            { id: 'fees', label: 'Fees & Payment Receipts' },
            { id: 'result', label: 'Entrance & Exam Card' },
            { id: 'leave', label: 'Apply Leave Request' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-3 text-xs font-bold rounded-t-xl transition whitespace-nowrap border-b-2 ${
                activeTab === tab.id
                  ? 'border-red-700 text-red-800 bg-white font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Attendance Rate</span>
              <h3 className="text-3xl font-black text-emerald-700 font-['Outfit']">
                {activeStudent.attendanceRate}%
              </h3>
              <p className="text-xs text-slate-500">Regular attendance record in 07:00 AM - 02:30 PM day classes.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Fee Status</span>
              <h3 className={`text-3xl font-black font-['Outfit'] ${activeStudent.feeDue > 0 ? 'text-amber-700' : 'text-emerald-700'}`}>
                {activeStudent.feeDue > 0 ? `₹${activeStudent.feeDue.toLocaleString('en-IN')} Due` : 'All Cleared'}
              </h3>
              <p className="text-xs text-slate-500">Paid: ₹{activeStudent.feePaid.toLocaleString('en-IN')}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Academic Wing</span>
              <h3 className="text-xl font-black text-slate-900 font-['Outfit']">
                {activeStudent.section}
              </h3>
              <p className="text-xs text-slate-500">Mentored under Director Devendra Prasad (Devi Lal).</p>
            </div>

            {/* Parent & Contact Details Card */}
            <div className="md:col-span-3 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-base text-slate-900 font-['Outfit'] border-b border-slate-200 pb-2">
                Student & Guardian Registered Record
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block">Father / Guardian:</span>
                  <b className="text-slate-800 text-sm">{activeStudent.parentName}</b>
                </div>
                <div>
                  <span className="text-slate-500 block">Contact Mobile:</span>
                  <b className="text-slate-800 text-sm">{activeStudent.parentPhone}</b>
                </div>
                <div>
                  <span className="text-slate-500 block">Blood Group:</span>
                  <b className="text-slate-800 text-sm">{activeStudent.bloodGroup}</b>
                </div>
                <div>
                  <span className="text-slate-500 block">Campus Address:</span>
                  <b className="text-slate-800">{activeStudent.address}</b>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: Fees */}
        {activeTab === 'fees' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-bold text-lg text-slate-900 font-['Outfit']">Tuition & Foundation Invoices</h3>
                <p className="text-xs text-slate-500">Session 2026-27 billing status</p>
              </div>
            </div>

            <div className="space-y-3">
              {studentFees.map(fee => (
                <div key={fee.id} className="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      fee.status === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {fee.status}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm mt-1">{fee.title}</h4>
                    <p className="text-xs text-slate-500">Due: {fee.dueDate} {fee.receiptNo && `• Receipt: ${fee.receiptNo}`}</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="font-black text-lg text-slate-900">₹{fee.amount.toLocaleString('en-IN')}</span>
                    {fee.status === 'PENDING' ? (
                      <button
                        onClick={() => handlePay(fee)}
                        className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white font-bold text-xs rounded-xl shadow transition cursor-pointer"
                      >
                        Pay Online
                      </button>
                    ) : (
                      <button
                        onClick={() => handleViewReceipt(fee)}
                        className="px-3.5 py-2 text-xs text-emerald-800 hover:bg-emerald-100 font-bold bg-emerald-50 border border-emerald-300 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>View Receipt</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {studentTx.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h4 className="font-bold text-sm text-slate-800 uppercase tracking-wider">
                  Recent Payment Receipts ({studentTx.length})
                </h4>
                <div className="space-y-2">
                  {studentTx.map(tx => (
                    <div key={tx.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div>
                        <span className="font-mono font-bold text-red-800">{tx.receiptNo}</span>
                        <span className="text-slate-400 mx-2">•</span>
                        <span className="font-semibold text-slate-800">{tx.feeTitle}</span>
                        <p className="text-[11px] text-slate-500 mt-0.5">{tx.paymentMethod} • {tx.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-black text-emerald-700">₹{tx.amount.toLocaleString('en-IN')}</span>
                        <button
                          onClick={() => setLatestReceipt(tx)}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] flex items-center gap-1 cursor-pointer transition"
                        >
                          <Printer className="w-3 h-3" />
                          <span>Print</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Result Card */}
        {activeTab === 'result' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-bold text-lg text-slate-900 font-['Outfit']">Entrance Examination Scorecard 2026</h3>
                <p className="text-xs text-slate-500">Declared on 15th February 2026</p>
              </div>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" /> Print Card
              </button>
            </div>

            {studentResult ? (
              <div className="p-6 rounded-2xl bg-gradient-to-br from-red-50 to-amber-50 border border-red-200 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-red-800 font-mono">Roll: {studentResult.rollNo}</span>
                    <h4 className="text-2xl font-black text-slate-900">{studentResult.studentName}</h4>
                  </div>
                  <span className="px-3 py-1 bg-emerald-600 text-white font-black text-xs rounded-full uppercase">
                    {studentResult.status} (Rank #{studentResult.rank})
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <span className="text-slate-500 block">Class:</span>
                    <b className="text-slate-900 text-sm">{studentResult.classLevel}</b>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Marks Obtained:</span>
                    <b className="text-red-700 text-sm">{studentResult.marksObtained} / {studentResult.totalMarks}</b>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Percentage:</span>
                    <b className="text-emerald-700 text-sm">{studentResult.percentage}%</b>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Admission Date:</span>
                    <b className="text-slate-900 text-sm">{studentResult.admissionDate}</b>
                  </div>
                </div>

                <div className="p-3 bg-white rounded-xl text-xs text-slate-700 border border-red-200">
                  <b>Remarks:</b> {studentResult.remarks}
                </div>
              </div>
            ) : (
              <div className="p-6 text-center text-slate-500 text-xs">
                No individual entrance exam record mapped for this profile.
              </div>
            )}
          </div>
        )}

        {/* TAB 4: Leave */}
        {activeTab === 'leave' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm max-w-xl space-y-4 animate-fade-in">
            <h3 className="font-bold text-lg text-slate-900 font-['Outfit']">Submit Leave Request</h3>
            
            {leaveSubmitted ? (
              <div className="p-6 text-center bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800 text-xs">
                <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-600 mb-2" />
                Leave application submitted successfully.
              </div>
            ) : (
              <form onSubmit={handleLeaveSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Number of Days</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={leaveDays}
                    onChange={(e) => setLeaveDays(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Reason for Absence</label>
                  <textarea
                    required
                    rows={3}
                    value={leaveReason}
                    onChange={(e) => setLeaveReason(e.target.value)}
                    placeholder="Provide medical or domestic reason..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-red-700 hover:bg-red-800 text-white font-bold rounded-xl transition cursor-pointer"
                >
                  Submit to Class Teacher
                </button>
              </form>
            )}

            {studentLeaves.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-2.5">
                <h4 className="font-bold text-xs text-slate-700 uppercase tracking-wider">
                  Submitted Leave History ({studentLeaves.length})
                </h4>
                {studentLeaves.map(lv => (
                  <div key={lv.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3 text-xs">
                    <div>
                      <p className="font-bold text-slate-800">{lv.days} Day{lv.days > 1 ? 's' : ''} Leave • {lv.submittedAt}</p>
                      <p className="text-slate-600 mt-0.5">{lv.reason}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-800 shrink-0">
                      {lv.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
