import 'dotenv/config'
import { getPayload } from 'payload'
import config from './payload.config'

async function seed() {
  const dbMode = process.env.DATABASE_URI?.startsWith('postgres')
    ? 'Supabase PostgreSQL'
    : 'Local SQLite (lal-classes.db)'
  console.log(`🚀 Initializing Payload CMS and connecting to ${dbMode}...`)
  const payload = await getPayload({ config })

  // 0. Seed Default Easy Admin Login
  const adminEmail = 'admin@lalclasses.com'
  const adminPassword = 'admin123'
  const existingAdmin = await payload.find({
    collection: 'users',
    where: { email: { equals: adminEmail } },
    limit: 1,
  })
  if (existingAdmin.totalDocs === 0) {
    console.log('🔐 Creating default Admin login account...')
    await payload.create({
      collection: 'users',
      data: {
        email: adminEmail,
        password: adminPassword,
        name: 'Principal Devendra Prasad',
        role: 'admin',
      },
    })
    console.log(`   Email:    ${adminEmail}`)
    console.log(`   Password: ${adminPassword}`)
  } else {
    console.log(`🔐 Admin account (${adminEmail}) already exists.`)
  }

  // 1. Seed Students
  const existingStudents = await payload.find({ collection: 'students', limit: 1 })
  if (existingStudents.totalDocs === 0) {
    console.log('📚 Seeding initial students...')
    const studentsData = [
      {
        admissionNo: 'LCCS/2026/0142',
        rollNo: '5A-01',
        name: 'Adarsh Raj',
        gender: 'Male',
        dob: '2014-06-12',
        grade: 'Class V',
        section: 'Target Foundation',
        parentName: 'Sunil Kumar',
        parentPhone: '+91 93042 22662',
        parentEmail: 'sunil.kr@gmail.com',
        address: 'Musadpur, Bihar Sharif, Nalanda - 803101',
        photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80',
        bloodGroup: 'B+',
        emergencyContact: '+91 93042 22662',
        attendanceRate: 98.2,
        feeDue: 0,
        feePaid: 18500,
        status: 'Active',
      },
      {
        admissionNo: 'LCCS/2026/0158',
        rollNo: '4A-08',
        name: 'Rohan Verma',
        gender: 'Male',
        dob: '2015-08-20',
        grade: 'Class IV',
        section: 'Junior Foundation',
        parentName: 'Rakesh Verma',
        parentPhone: '+91 94318 72110',
        parentEmail: 'rakesh.verma@yahoo.com',
        address: 'Chhoti Pahari, Bihar Sharif, Nalanda - 803101',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
        bloodGroup: 'O+',
        emergencyContact: '+91 94318 72110',
        attendanceRate: 95.5,
        feeDue: 17500,
        feePaid: 15000,
        status: 'Active',
      },
      {
        admissionNo: 'LCCS/2026/0192',
        rollNo: '3A-04',
        name: 'Shreya Patel',
        gender: 'Female',
        dob: '2016-03-15',
        grade: 'Class III',
        section: 'Learner Batch',
        parentName: 'Santosh Patel',
        parentPhone: '+91 98350 44556',
        parentEmail: 'santosh.patel@gmail.com',
        address: 'Ranchi Road, Bihar Sharif, Nalanda - 803101',
        photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
        bloodGroup: 'A+',
        emergencyContact: '+91 98350 44556',
        attendanceRate: 96.8,
        feeDue: 0,
        feePaid: 16000,
        status: 'Active',
      },
    ]

    const createdStudents: Record<string, string> = {}
    for (const st of studentsData) {
      const doc = await payload.create({ collection: 'students', data: st as never })
      createdStudents[st.admissionNo] = String(doc.id)
    }

    // 2. Seed Fees linked to created students
    console.log('💳 Seeding initial fee invoices...')
    const feesData = [
      {
        studentId: createdStudents['LCCS/2026/0142'],
        admissionNo: 'LCCS/2026/0142',
        studentName: 'Adarsh Raj',
        grade: 'Class 5 Target Foundation',
        term: 'Term 1 (Session 2026-27)',
        title: 'Tuition & Sainik/Military Foundation Material Fee',
        amount: 18500,
        dueDate: '2026-03-31',
        status: 'PAID',
        paidDate: '2026-02-21',
        receiptNo: 'LCCS-RCP-2026-9021',
      },
      {
        studentId: createdStudents['LCCS/2026/0158'],
        admissionNo: 'LCCS/2026/0158',
        studentName: 'Rohan Verma',
        grade: 'Class 4 Junior Foundation',
        term: 'Term 1 (Session 2026-27)',
        title: 'Junior Foundation Academic & Test Series Fee',
        amount: 17500,
        dueDate: '2026-03-31',
        status: 'PENDING',
      },
      {
        studentId: createdStudents['LCCS/2026/0192'],
        admissionNo: 'LCCS/2026/0192',
        studentName: 'Shreya Patel',
        grade: 'Class 3 Learner Batch',
        term: 'Term 1 (Session 2026-27)',
        title: 'Class 3 Learner Academic & Study Kit Fee',
        amount: 16000,
        dueDate: '2026-03-31',
        status: 'PAID',
        paidDate: '2026-02-22',
        receiptNo: 'LCCS-RCP-2026-9045',
      },
    ]

    for (const fee of feesData) {
      await payload.create({ collection: 'fees', data: fee as never })
    }

    // 3. Seed Initial Transaction
    await payload.create({
      collection: 'transactions',
      data: {
        receiptNo: 'LCCS-RCP-2026-9021',
        orderId: 'ORDER_LCCS_8831',
        paymentId: 'pay_LCCS_Live8831',
        studentId: createdStudents['LCCS/2026/0142'],
        studentName: 'Adarsh Raj',
        admissionNo: 'LCCS/2026/0142',
        grade: 'Class 5 Target Foundation',
        amount: 18500,
        paymentMethod: 'UPI',
        date: '2026-02-21 11:30 AM',
        status: 'SUCCESS',
        feeTitle: 'Tuition & Sainik/Military Foundation Material Fee',
      },
    })
  }

  // 4. Seed Entrance Results 2026
  const existingResults = await payload.find({ collection: 'results', limit: 1 })
  if (existingResults.totalDocs === 0) {
    console.log('🏆 Seeding Entrance Exam Results 2026...')
    const resultsData = [
      {
        rollNo: 'LCCS-2601',
        studentName: 'Adarsh Raj',
        fatherName: 'Sunil Kumar',
        classLevel: 'Class V',
        marksObtained: 288,
        totalMarks: 300,
        percentage: 96.0,
        rank: 1,
        status: 'QUALIFIED',
        testDate: '08 Feb 2026',
        interviewDate: '18 Feb 2026',
        admissionDate: '21 Feb 2026',
        remarks: 'Rank 1 Topper - Selected for Target Class V (Sainik/Military Foundation)',
      },
      {
        rollNo: 'LCCS-2602',
        studentName: 'Priya Kumari',
        fatherName: 'Manoj Prasad',
        classLevel: 'Class V',
        marksObtained: 282,
        totalMarks: 300,
        percentage: 94.0,
        rank: 2,
        status: 'QUALIFIED',
        testDate: '08 Feb 2026',
        interviewDate: '18 Feb 2026',
        admissionDate: '21 Feb 2026',
        remarks: 'Rank 2 - Exceptional performance in Mathematics & Intelligence',
      },
      {
        rollNo: 'LCCS-2603',
        studentName: 'Rohan Verma',
        fatherName: 'Rakesh Verma',
        classLevel: 'Class IV',
        marksObtained: 279,
        totalMarks: 300,
        percentage: 93.0,
        rank: 1,
        status: 'QUALIFIED',
        testDate: '08 Feb 2026',
        interviewDate: '18 Feb 2026',
        admissionDate: '21 Feb 2026',
        remarks: 'Class IV Topper - Selected for Junior Foundation Batch',
      },
      {
        rollNo: 'LCCS-2605',
        studentName: 'Shreya Patel',
        fatherName: 'Santosh Patel',
        classLevel: 'Class III',
        marksObtained: 285,
        totalMarks: 300,
        percentage: 95.0,
        rank: 1,
        status: 'QUALIFIED',
        testDate: '08 Feb 2026',
        interviewDate: '19 Feb 2026',
        admissionDate: '22 Feb 2026',
        remarks: 'Class III Topper - Selected for Learner Foundation Batch',
      },
    ]

    for (const r of resultsData) {
      await payload.create({ collection: 'results', data: r as never })
    }
  }

  // 5. Seed Notices
  const existingNotices = await payload.find({ collection: 'notices', limit: 1 })
  if (existingNotices.totalDocs === 0) {
    console.log('📢 Seeding Official Notices...')
    const noticesData = [
      {
        title: 'Admission Notification for Class III, IV & V Session 2026-27',
        category: 'ADMISSION',
        date: '02 Jan 2026',
        summary: 'Registrations are open for session 2026-27 for Learner Class III, Junior Foundation Class IV, and Target Class V.',
        content: 'Lal Classes Concept School announces admission for Class III, IV & V for the upcoming academic session 2026-27. Forms can be downloaded online or collected directly from the school counter at Musadpur, Chhoti Pahari Road, Bihar Sharif.',
        important: true,
        fileUrl: '/live-assets/AdmissionNotice_2026.webp',
        attachmentName: 'AdmissionNotice_2026.webp',
      },
      {
        title: 'Entrance Exam Result 2026 Declared (Class - III, IV & V)',
        category: 'EXAMINATION',
        date: '15 Feb 2026',
        summary: 'The entrance test result for Session 2026-27 is officially published. Check scorecard and merit rank.',
        content: 'The results of the Entrance Examination held on 8th February 2026 for Class III, IV, and V have been officially declared. Parents of selected candidates are requested to complete admission formalities between 08:00 AM and 03:00 PM.',
        important: true,
        fileUrl: '/live-assets/Results_2026.webp',
        attachmentName: 'Results_2026.webp',
      },
    ]

    for (const n of noticesData) {
      await payload.create({ collection: 'notices', data: n as never })
    }
  }

  // Normalize any legacy numeric class labels (Class 3 -> Class III, etc.)
  const gradeNormalizationMap: Record<string, string> = {
    'Class 1': 'Class I',
    'Class 2': 'Class II',
    'Class 3': 'Class III',
    'Class 4': 'Class IV',
    'Class 5': 'Class V',
    'Class 6': 'Class VI',
    'Class 7': 'Class VII',
    'Class 8': 'Class VIII',
  }
  const allStudentsCheck = await payload.find({ collection: 'students', limit: 200 })
  for (const st of allStudentsCheck.docs) {
    const normalized = gradeNormalizationMap[String(st.grade)]
    if (normalized) {
      await payload.update({
        collection: 'students',
        id: st.id,
        data: { grade: normalized as 'Class I' | 'Class II' | 'Class III' | 'Class IV' | 'Class V' | 'Class VI' | 'Class VII' | 'Class VIII' },
      })
    }
  }

  console.log('✅ Seed completed successfully! Open http://localhost:3001/admin and sign in with admin@lalclasses.com / admin123.')
  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Seed error:', err)
  process.exit(1)
})
