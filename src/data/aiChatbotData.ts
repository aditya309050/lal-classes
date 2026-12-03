export interface AiAction {
  label: string;
  type: 'action_view' | 'admission_modal' | 'whatsapp' | 'call' | 'download';
  view?: string;
  url?: string;
  phone?: string;
  customMessage?: string;
}

export interface FixedFaqItem {
  id: string;
  shortLabel: string;
  icon: string;
  question: string;
  keywords: string[];
  response: {
    title: string;
    badge?: string;
    summary: string;
    points: string[];
    note?: string;
    actions: AiAction[];
  };
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text?: string;
  timestamp: string;
  richContent?: {
    title: string;
    badge?: string;
    summary: string;
    points: string[];
    note?: string;
    actions: AiAction[];
  };
}

export const FIXED_FAQ_LIST: FixedFaqItem[] = [
  {
    id: 'admission',
    shortLabel: 'Admission 2026-27 & Process',
    icon: 'GraduationCap',
    question: 'How can I apply for Admission 2026-27?',
    keywords: ['admission', 'apply', 'form', 'admission form', 'session', 'admit', 'eligibility', 'documents', 'class 3', 'class 4', 'class 5', 'class 6', 'registration'],
    response: {
      title: 'Session 2026-27 Admission Guidelines',
      badge: 'Registrations Open',
      summary: 'Admissions are currently underway for Learner Class III, Junior Foundation Class IV, Target Class V, and CBSE Classes I to VIII.',
      points: [
        'Eligible Classes: Class I to VIII (Bihar Govt. Approved & CBSE NCERT Curriculum).',
        'How to Apply: Fill the online form right here on this website or collect it from the school reception counter.',
        'Required Documents: 2 Passport size photos, previous class marksheet, Student & Parent Aadhaar card, Birth certificate.',
        'Entrance Counseling: Regular interaction and diagnostic evaluation at our Musadpur campus.'
      ],
      note: 'Need help filling the form? You can start the application directly below or chat with our desk on WhatsApp.',
      actions: [
        { label: '📝 Fill Online Admission Form', type: 'admission_modal' },
        { label: '📄 Download Printable Form (PDF)', type: 'download', url: '/live-assets/Admission_Form.pdf' },
        { label: '💬 WhatsApp: Inquiry regarding Admission', type: 'whatsapp', customMessage: 'Hello Sir, I have an inquiry regarding Admission for Session 2026-27 at Lal Classes Concept School. Please guide me.' }
      ]
    }
  },
  {
    id: 'sainik-rms',
    shortLabel: 'Sainik / RMS Entrance Batch',
    icon: 'Shield',
    question: 'Tell me about Sainik School & RMS Entrance Preparation',
    keywords: ['sainik', 'military', 'rms', 'rk mission', 'r.k. mission', 'deoghar', 'purulia', 'aissee', 'chail', 'ajmer', 'dholpur', 'entrance', 'coaching', 'batch'],
    response: {
      title: 'Sainik, RMS & R.K. Mission Foundation Program',
      badge: 'Flagship Results Batch',
      summary: 'Lal Classes Concept School is Bihar Sharif’s premier results-maker institute for Sainik School Nalanda/Gopalganj, Rashtriya Military Schools (RMS), and Ramakrishna Mission Vidyapith.',
      points: [
        'Exclusive Math Shortcuts: Proprietary speed formulas formulated by Director Devendra Prasad (Devi Lal).',
        'Subject Coverage: Complete mastery of Mathematics (150 Marks), Reasoning/Intelligence, General Science, English & Hindi Grammar.',
        'Daily 2-Hour Mock Tests: Timed OMR sheet simulations matching exact AISSEE and RMS examination patterns.',
        'High Selection Track Record: Proven historic top ranks and high selection percentages every year.'
      ],
      note: 'Batches for Class IV and Class V target aspirants are currently enrolling.',
      actions: [
        { label: '📚 View Entrance Batch Details', type: 'action_view', view: 'courses' },
        { label: '🏆 View 2026 Toppers & Results', type: 'action_view', view: 'results' },
        { label: '💬 WhatsApp for Batch Timings', type: 'whatsapp', customMessage: 'Hello Sir, I have an inquiry regarding Sainik School & Military School (RMS) entrance preparation course.' }
      ]
    }
  },
  {
    id: 'fee-structure',
    shortLabel: 'Inquiry regarding Fee',
    icon: 'CreditCard',
    question: 'What is the Fee Structure and online payment method?',
    keywords: ['fee', 'fees', 'cost', 'charge', 'charges', 'payment', 'pay fee', 'quick fee', 'upi', 'phonepe', 'gpay', 'tuition fee', 'concession', 'admission fee'],
    response: {
      title: 'School Fee Structure & Payment Modes',
      badge: 'Secure & Transparent',
      summary: 'We maintain an affordable and transparent fee schedule for academic schooling and entrance coaching.',
      points: [
        'Affordable Tuition: Structured monthly and term fees based on class level (Class III to Class VIII).',
        '100% Online Fee Payment: Pay conveniently via UPI (GPay, PhonePe, Paytm), Netbanking, Debit/Credit cards on our Quick Fee Pay portal.',
        'Instant Official Receipts: Receive computer-generated printable receipts with verified transaction IDs immediately.',
        'Campus Fee Counter: Open Monday through Saturday, 08:00 AM to 02:00 PM for in-person cash/cheque clearance.'
      ],
      note: 'You can pay pending tuition or admission fees directly online in less than 60 seconds.',
      actions: [
        { label: '💳 Go to Quick Fee Pay Portal', type: 'action_view', view: 'quick-fee' },
        { label: '💬 WhatsApp: Inquiry regarding Fee', type: 'whatsapp', customMessage: 'Hello Sir, I have an inquiry regarding School Fee Structure and Payment at Lal Classes Concept School. Please guide me.' }
      ]
    }
  },
  {
    id: 'hostel-transport',
    shortLabel: 'Hostel & Bus Transport Facility',
    icon: 'Bus',
    question: 'What are the Hostel and Bus Transport facilities?',
    keywords: ['hostel', 'boarding', 'food', 'mess', 'stay', 'transport', 'bus', 'van', 'pickup', 'route', 'sohsarai', 'chhoti pahari', 'security', 'cctv'],
    response: {
      title: 'Hostel Living & Safe Transport Network',
      badge: '24/7 Security & Care',
      summary: 'We provide comprehensive residential boarding and reliable transport across Nalanda district.',
      points: [
        'Disciplined Residential Hostel: Safe hostel with 24/7 warden supervision, hygienic pure vegetarian food, and clean living quarters.',
        'Evening Supervised Study: Mandatory 3-hour evening guided study sessions under specialized subject mentors.',
        'School Bus & Van Routes: Fleet covers Musadpur, Chhoti Pahari, Sohsarai, Ramchandrapur, Bihar Sharif Bypass, and nearby surrounding areas.',
        'Safety & Vigilance: Full campus and hostel CCTV surveillance with round-the-clock security.'
      ],
      note: 'Bus seats and hostel beds are allocated on a first-come, first-served basis upon admission confirmation.',
      actions: [
        { label: '📞 Call Reception (+91 8969940709)', type: 'call', phone: '+918969940709' },
        { label: '💬 WhatsApp for Bus Route Details', type: 'whatsapp', customMessage: 'Hello Reception, please share bus route availability and hostel accommodation charges.' }
      ]
    }
  },
  {
    id: 'school-timings',
    shortLabel: 'School Timings & Daily Routine',
    icon: 'Clock',
    question: 'What are the School Timings and daily schedule?',
    keywords: ['timing', 'timings', 'hours', 'time', 'routine', 'schedule', 'opening time', 'closing time', 'sunday', 'daily class'],
    response: {
      title: 'Academic Routine & Operational Hours',
      badge: 'Disciplined Schedule',
      summary: 'Our academic schedule is optimized to provide both standard CBSE education and competitive entrance training.',
      points: [
        'Daily Regular Day Classes: 07:00 AM to 02:30 PM (Monday to Saturday).',
        'Academic Distribution: Morning conceptual theory lectures, followed by post-lunch problem-solving and doubt sessions.',
        'Reception & Administrative Desk: 07:00 AM to 08:00 PM (Direct assistance via WhatsApp & phone).',
        'Campus Location: Musadpur, Chhoti Pahari Road, Behind Sharm Kalyan Maidan, Bihar Sharif (Nalanda), PIN - 803101.'
      ],
      note: 'Parents wishing to meet the Principal are advised to visit between 09:00 AM and 01:00 PM on working days.',
      actions: [
        { label: '📍 View Campus Location & Map', type: 'action_view', view: 'contact' },
        { label: '💬 WhatsApp Reception Desk', type: 'whatsapp', customMessage: 'Hello Reception, I want to schedule a visit to the school campus.' }
      ]
    }
  },
  {
    id: 'entrance-results',
    shortLabel: 'Entrance Test 2026 Results',
    icon: 'Award',
    question: 'How can I check the Entrance Test 2026 Results?',
    keywords: ['result', 'results', 'rank', 'marks', 'score', 'topper', 'cutoff', 'entrance result', 'adarsh raj', 'selected', 'waitlist'],
    response: {
      title: 'Entrance Test 2026 Official Results',
      badge: 'Results Published',
      summary: 'The entrance examination results for Class III, IV, and V have been officially announced with full merit lists.',
      points: [
        'Rank 1 Topper: Adarsh Raj scored 288/300 (96.0%) in Class V (Sainik & Military Foundation batch).',
        'Class IV Topper: Rohan Verma scored 279/300 (93.0%).',
        'Class III Topper: Shreya Patel scored 285/300 (95.0%).',
        'Online Scorecard Search: Search candidate score and rank directly on our Results portal by Student Name or Roll Number.'
      ],
      note: 'Selected students must complete admission formalities at the office counter.',
      actions: [
        { label: '🏆 Check Scorecard on Results Page', type: 'action_view', view: 'results' },
        { label: '💬 WhatsApp Help with Roll No.', type: 'whatsapp', customMessage: 'Hello Reception, please help me check the entrance test result for Roll Number: ' }
      ]
    }
  },
  {
    id: 'contact-director',
    shortLabel: 'Contact Director & Campus Visit',
    icon: 'PhoneCall',
    question: 'How to contact the Director or visit the Campus?',
    keywords: ['contact', 'director', 'principal', 'devendra prasad', 'devi lal', 'phone', 'mobile', 'call', 'number', 'address', 'visit', 'location', 'where'],
    response: {
      title: 'Direct Campus & Leadership Contact',
      badge: 'Always Accessible',
      summary: 'Feel free to reach out to the administrative office or meet Principal Devendra Prasad (Devi Lal).',
      points: [
        'Principal & Director: Devendra Prasad (Devi Lal) — Renowned educator & mentor.',
        'Direct WhatsApp & Reception: +91 8969940709',
        'Main School Helpline: +91-9304222662',
        'Official Email: lalclassesbs@gmail.com / info@lalclasses.com',
        'Campus Address: Musadpur, Chhoti Pahari Road, Behind Sharm Kalyan Maidan, Bihar Sharif (Nalanda), PIN - 803101, Bihar.'
      ],
      note: 'School receptionists reply promptly on WhatsApp during office hours.',
      actions: [
        { label: '📞 Call Reception (+91 8969940709)', type: 'call', phone: '+918969940709' },
        { label: '💬 Chat on WhatsApp Now', type: 'whatsapp', customMessage: 'Hello Reception, I would like to speak regarding an inquiry about Lal Classes Concept School.' },
        { label: '📍 Open Contact & Location Page', type: 'action_view', view: 'contact' }
      ]
    }
  }
];

export const getAiResponseForQuery = (query: string): FixedFaqItem['response'] => {
  const clean = query.toLowerCase().trim();

  // Check keyword matches across our fixed FAQ items
  let bestMatch: FixedFaqItem | null = null;
  let highestScore = 0;

  for (const item of FIXED_FAQ_LIST) {
    let score = 0;
    for (const kw of item.keywords) {
      if (clean.includes(kw)) {
        score += kw.length; // weight longer specific keywords higher
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && highestScore > 0) {
    return bestMatch.response;
  }

  // Polite, intelligent fallback
  return {
    title: 'School Reception Desk Assistance',
    badge: 'Reception Available',
    summary: `Thank you for your question regarding "${query}". Here is the general assistance for your inquiry:`,
    points: [
      'Lal Classes Concept School is affiliated to Bihar Education Dept (Class I to VIII) with IIT/PMT & Sainik/RMS foundation training.',
      'Our dedicated School Receptionist is available directly on WhatsApp (+91 8969940709) to answer any customized query immediately.',
      'You can also visit our campus at Musadpur, Chhoti Pahari Road, Behind Sharm Kalyan Maidan, Bihar Sharif.',
      'Select any of our quick topics below for instant answers on Admissions, Fees, Sainik preparation, or Results.'
    ],
    note: 'Would you like to connect directly with the Receptionist on WhatsApp or call our desk?',
    actions: [
      { label: '📝 Inquiry regarding Admission', type: 'whatsapp', customMessage: 'Hello Sir, I have an inquiry regarding Admission for Session 2026-27 at Lal Classes Concept School. Please guide me.' },
      { label: '💳 Inquiry regarding Fee', type: 'whatsapp', customMessage: 'Hello Sir, I have an inquiry regarding School Fee Structure and Payment at Lal Classes Concept School. Please guide me.' },
      { label: '💬 Chat on WhatsApp (+91 8969940709)', type: 'whatsapp', customMessage: `Hello Sir, I have an inquiry regarding: "${query}". Please guide me.` }
    ]
  };
};
