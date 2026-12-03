-- =========================================================================
-- LAL CLASSES CONCEPT SCHOOL - SUPABASE DATABASE SCHEMA
-- Bihar Sharif (Nalanda), PIN - 803101, Bihar
-- Affiliated to Education Department of Bihar (Class I – VIII)
-- UDISE Code: 10270311205 | Trust Reg: 2291386202194120450
-- =========================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. ADMISSIONS TABLE
create table if not exists public.admissions (
    id text primary key,
    application_id text unique not null,
    student_name text not null,
    dob text not null,
    gender text not null,
    grade_applying text not null,
    target_course text not null,
    parent_name text not null,
    parent_email text,
    parent_phone text not null,
    previous_school text,
    address text not null,
    applied_date date default current_date,
    status text default 'SUBMITTED' check (status in ('SUBMITTED', 'VERIFIED', 'ADMITTED')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.admissions enable row level security;
drop policy if exists "Allow public to submit admissions" on public.admissions;
create policy "Allow public to submit admissions"
    on public.admissions for insert
    with check (true);
drop policy if exists "Allow read admissions" on public.admissions;
create policy "Allow read admissions"
    on public.admissions for select
    using (true);

-- 2. GRIEVANCES TABLE
create table if not exists public.grievances (
    id text primary key,
    ticket_no text unique not null,
    full_name text not null,
    mobile_no text not null,
    subject text not null,
    category text not null,
    message text not null,
    submitted_at text not null,
    status text default 'SUBMITTED' check (status in ('SUBMITTED', 'UNDER_REVIEW', 'RESOLVED')),
    resolution_notes text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.grievances enable row level security;
drop policy if exists "Allow public to submit grievances" on public.grievances;
create policy "Allow public to submit grievances"
    on public.grievances for insert
    with check (true);
drop policy if exists "Allow read grievances" on public.grievances;
create policy "Allow read grievances"
    on public.grievances for select
    using (true);

-- 3. STUDENTS TABLE
create table if not exists public.students (
    id text primary key,
    admission_no text unique not null,
    roll_no text not null,
    name text not null,
    gender text check (gender in ('Male', 'Female')),
    dob date not null,
    grade text not null,
    section text not null,
    parent_name text not null,
    parent_phone text not null,
    parent_email text,
    address text,
    photo text,
    blood_group text,
    emergency_contact text,
    attendance_rate numeric(5, 2) default 95.0,
    fee_due numeric(10, 2) default 0,
    fee_paid numeric(10, 2) default 0,
    status text default 'Active' check (status in ('Active', 'Inactive')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.students enable row level security;
drop policy if exists "Allow read students" on public.students;
create policy "Allow read students"
    on public.students for select
    using (true);
drop policy if exists "Allow update students" on public.students;
create policy "Allow update students"
    on public.students for update
    using (true);

-- 4. FEES TABLE
create table if not exists public.fees (
    id text primary key,
    student_id text references public.students(id) on delete cascade,
    admission_no text not null,
    student_name text not null,
    grade text not null,
    term text not null,
    title text not null,
    amount numeric(10, 2) not null,
    due_date date not null,
    status text default 'PENDING' check (status in ('PAID', 'PENDING', 'OVERDUE')),
    paid_date date,
    receipt_no text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.fees enable row level security;
drop policy if exists "Allow read fees" on public.fees;
create policy "Allow read fees"
    on public.fees for select
    using (true);
drop policy if exists "Allow update fees" on public.fees;
create policy "Allow update fees"
    on public.fees for update
    using (true);

-- 5. TRANSACTIONS TABLE
create table if not exists public.transactions (
    id text primary key,
    receipt_no text unique not null,
    order_id text not null,
    payment_id text not null,
    student_id text not null,
    student_name text not null,
    admission_no text not null,
    grade text not null,
    amount numeric(10, 2) not null,
    payment_method text not null,
    date text not null,
    status text default 'SUCCESS' check (status in ('SUCCESS', 'FAILED')),
    fee_title text not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.transactions enable row level security;
drop policy if exists "Allow insert transactions" on public.transactions;
create policy "Allow insert transactions"
    on public.transactions for insert
    with check (true);
drop policy if exists "Allow read transactions" on public.transactions;
create policy "Allow read transactions"
    on public.transactions for select
    using (true);

-- 6. CONTACT MESSAGES TABLE
create table if not exists public.contact_messages (
    id text primary key,
    full_name text not null,
    email text,
    phone text not null,
    subject text not null,
    message text not null,
    submitted_at text not null,
    status text default 'NEW' check (status in ('NEW', 'REPLIED')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.contact_messages enable row level security;
drop policy if exists "Allow public to submit contact_messages" on public.contact_messages;
create policy "Allow public to submit contact_messages"
    on public.contact_messages for insert
    with check (true);
drop policy if exists "Allow read contact_messages" on public.contact_messages;
create policy "Allow read contact_messages"
    on public.contact_messages for select
    using (true);

-- 7. LEAVE REQUESTS TABLE
create table if not exists public.leave_requests (
    id text primary key,
    student_id text not null,
    student_name text not null,
    admission_no text not null,
    grade text not null,
    days integer not null check (days > 0 and days <= 30),
    reason text not null,
    submitted_at text not null,
    status text default 'PENDING' check (status in ('PENDING', 'APPROVED', 'REJECTED')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.leave_requests enable row level security;
drop policy if exists "Allow insert leave_requests" on public.leave_requests;
create policy "Allow insert leave_requests"
    on public.leave_requests for insert
    with check (true);
drop policy if exists "Allow read leave_requests" on public.leave_requests;
create policy "Allow read leave_requests"
    on public.leave_requests for select
    using (true);

-- =========================================================================
-- INDEXES FOR HIGH-TRAFFIC LOOKUPS
-- =========================================================================
create index if not exists idx_students_admission_no on public.students (admission_no);
create index if not exists idx_fees_student_status on public.fees (student_id, status);
create index if not exists idx_admissions_phone on public.admissions (parent_phone);
create index if not exists idx_grievances_ticket on public.grievances (ticket_no);
create index if not exists idx_transactions_student on public.transactions (student_id);

-- =========================================================================
-- SEED DATA (INITIAL SCHOLARS & DEMO RECORDS)
-- =========================================================================

insert into public.students (
    id, admission_no, roll_no, name, gender, dob, grade, section,
    parent_name, parent_phone, parent_email, address, photo,
    blood_group, emergency_contact, attendance_rate, fee_due, fee_paid, status
) values
(
    'std-1', 'LCCS/2026/0142', '5A-01', 'Adarsh Raj', 'Male', '2014-06-12',
    'Class 5', 'Target Foundation', 'Sunil Kumar', '+91 93042 22662', 'sunil.kr@gmail.com',
    'Musadpur, Bihar Sharif, Nalanda - 803101', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80',
    'B+', '+91 93042 22662', 98.2, 0, 18500, 'Active'
),
(
    'std-2', 'LCCS/2026/0158', '4A-08', 'Rohan Verma', 'Male', '2015-08-20',
    'Class 4', 'Junior Foundation', 'Rakesh Verma', '+91 94318 72110', 'rakesh.verma@yahoo.com',
    'Chhoti Pahari, Bihar Sharif, Nalanda - 803101', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    'O+', '+91 94318 72110', 95.5, 2500, 15000, 'Active'
),
(
    'std-3', 'LCCS/2026/0192', '3A-04', 'Shreya Patel', 'Female', '2016-03-15',
    'Class 3', 'Learner Batch', 'Santosh Patel', '+91 98350 44556', 'santosh.patel@gmail.com',
    'Ranchi Road, Bihar Sharif, Nalanda - 803101', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    'A+', '+91 98350 44556', 96.8, 0, 16000, 'Active'
)
on conflict (id) do nothing;

insert into public.fees (
    id, student_id, admission_no, student_name, grade, term, title, amount, due_date, status, paid_date, receipt_no
) values
('fee-1', 'std-2', 'LCCS/2026/0158', 'Rohan Verma', 'Class 4', 'Term 4 (Feb 2026)', 'Monthly Tuition & Foundation Prep Fee', 2500, '2026-02-28', 'PENDING', null, null),
('fee-2', 'std-1', 'LCCS/2026/0142', 'Adarsh Raj', 'Class 5', 'Term 4 (Feb 2026)', 'Monthly Target Foundation Fee', 3500, '2026-02-28', 'PAID', '2026-02-10', 'LCCS-RCP-2026-8841'),
('fee-3', 'std-3', 'LCCS/2026/0192', 'Shreya Patel', 'Class 3', 'Term 4 (Feb 2026)', 'Monthly Learner Foundation Fee', 2200, '2026-02-28', 'PAID', '2026-02-12', 'LCCS-RCP-2026-8854')
on conflict (id) do nothing;
